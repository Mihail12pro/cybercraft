#!/usr/bin/env python3
"""Local-only admin editor for the Cybercraft site.

Run from anywhere:

    python tools/admin.py

What it does:
  * starts a tiny local API on 127.0.0.1 (random port) that saves content to
    public/content.json and uploaded images to public/uploads/
  * starts Next.js in dev mode with LOCAL_ADMIN=1, which enables /admin
  * opens http://localhost:<port>/admin in your browser

The production build never contains /admin (see next.config.mjs), so this
tool and the editor stay strictly on your machine.
"""

from __future__ import annotations

import base64
import binascii
import hashlib
import hmac
import json
import os
import re
import secrets
import shutil
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

TOOLS_DIR = Path(__file__).resolve().parent
ROOT = TOOLS_DIR.parent
PUBLIC_DIR = ROOT / "public"
CONTENT_FILE = PUBLIC_DIR / "content.json"
UPLOADS_DIR = PUBLIC_DIR / "uploads"
AUTH_FILE = TOOLS_DIR / ".admin-auth.json"

SALT = "cybercraft-admin-2026:"
# sha256(SALT + "hotpotato99"); change the password from the admin "password" tab.
DEFAULT_PASSWORD_HASH = "8233662d31cc55d2a94ad8b79da085af7faea133b409ebe80337dcbd9fb13679"

TOKENS: set[str] = set()
TOKENS_LOCK = threading.Lock()
WRITE_LOCK = threading.Lock()

IMAGE_EXTENSIONS = {".webp", ".png", ".jpg", ".jpeg", ".gif", ".svg", ".avif"}
UPLOAD_RE = re.compile(r"^data:image/(png|jpeg|jpg|webp|gif|svg\+xml);base64,(.+)$", re.S)
UPLOAD_EXT = {
    "png": ".png",
    "jpeg": ".jpg",
    "jpg": ".jpg",
    "webp": ".webp",
    "gif": ".gif",
    "svg+xml": ".svg",
}
ORIGIN_RE = re.compile(r"^https?://(?:localhost|127\.0\.0\.1)(?::\d+)?$")


def password_hash(password: str) -> str:
    return hashlib.sha256((SALT + password).encode("utf-8")).hexdigest()


def load_password_hash() -> str:
    try:
        data = json.loads(AUTH_FILE.read_text(encoding="utf-8"))
        value = data.get("hash") if isinstance(data, dict) else None
        if isinstance(value, str) and len(value) == 64:
            return value.lower()
    except Exception:
        pass
    return DEFAULT_PASSWORD_HASH


def save_password_hash(value: str) -> None:
    AUTH_FILE.write_text(json.dumps({"hash": value}, indent=2) + "\n", encoding="utf-8")


def write_content(content: dict) -> None:
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    text = json.dumps(content, ensure_ascii=False, indent=2) + "\n"
    tmp = CONTENT_FILE.with_name(f"{CONTENT_FILE.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    with WRITE_LOCK:
        tmp.write_text(text, encoding="utf-8")
        os.replace(tmp, CONTENT_FILE)


def safe_write_upload(raw: bytes, ext: str) -> str:
    digest = hashlib.sha1(raw).hexdigest()[:16]
    UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
    target = UPLOADS_DIR / f"img-{digest}{ext}"
    if not target.exists():
        with WRITE_LOCK:
            tmp = target.with_name(target.name + f".{threading.get_ident()}.tmp")
            tmp.write_bytes(raw)
            os.replace(tmp, target)
    return f"/uploads/{target.name}"


def list_images() -> list[str]:
    if not PUBLIC_DIR.exists():
        return []
    found: list[str] = []
    for path in PUBLIC_DIR.rglob("*"):
        if not path.is_file():
            continue
        if path.suffix.lower() not in IMAGE_EXTENSIONS:
            continue
        rel = path.relative_to(PUBLIC_DIR).as_posix()
        found.append("/" + rel)
    found.sort(key=lambda item: item.lower())
    return found


class Handler(BaseHTTPRequestHandler):
    server_version = "CybercraftLocalAdmin/1.0"

    def log_message(self, fmt: str, *args) -> None:
        pass

    def _cors_headers(self) -> None:
        origin = self.headers.get("Origin", "")
        if origin and ORIGIN_RE.match(origin):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")

    def _json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self._cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _body_json(self, limit: int = 64 * 1024 * 1024):
        try:
            length = int(self.headers.get("Content-Length", "0") or "0")
        except ValueError:
            return None
        if length <= 0 or length > limit:
            return None
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            return None

    def _bearer_token(self) -> str:
        header = self.headers.get("Authorization", "")
        if header.startswith("Bearer "):
            return header[7:].strip()
        query = parse_qs(urlsplit(self.path).query)
        values = query.get("token")
        return values[0] if values else ""

    def _authorized(self) -> bool:
        token = self._bearer_token()
        if not token:
            return False
        with TOKENS_LOCK:
            return token in TOKENS

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self._cors_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        path = urlsplit(self.path).path
        if path == "/api/images":
            if not self._authorized():
                return self._json(401, {"error": "Neautentificat."})
            return self._json(200, {"images": list_images()})
        return self._json(404, {"error": "Nu există."})

    def do_POST(self) -> None:  # noqa: N802
        path = urlsplit(self.path).path

        if path == "/api/login":
            data = self._body_json(limit=1024 * 1024)
            password = data.get("password") if isinstance(data, dict) else None
            if not isinstance(password, str):
                return self._json(400, {"error": "Cerere invalidă."})
            if hmac.compare_digest(password_hash(password), load_password_hash()):
                token = secrets.token_urlsafe(24)
                with TOKENS_LOCK:
                    TOKENS.add(token)
                return self._json(200, {"token": token})
            return self._json(401, {"error": "Parolă greșită."})

        if not self._authorized():
            return self._json(401, {"error": "Neautentificat."})

        if path == "/api/password":
            data = self._body_json(limit=1024 * 1024)
            if not isinstance(data, dict):
                return self._json(400, {"error": "Cerere invalidă."})
            current = data.get("currentPassword")
            new = data.get("newPassword")
            if not isinstance(current, str) or not isinstance(new, str):
                return self._json(400, {"error": "Cerere invalidă."})
            if not hmac.compare_digest(password_hash(current), load_password_hash()):
                return self._json(403, {"error": "Parola actuală este greșită."})
            if len(new) < 8:
                return self._json(400, {"error": "Parola nouă trebuie să aibă cel puțin 8 caractere."})
            save_password_hash(password_hash(new))
            return self._json(200, {"ok": True})

        if path == "/api/content/reset":
            write_content({})
            return self._json(200, {"ok": True})

        if path == "/api/upload":
            data = self._body_json(limit=32 * 1024 * 1024)
            if not isinstance(data, dict):
                return self._json(400, {"error": "Cerere invalidă."})
            data_url = data.get("dataUrl")
            if not isinstance(data_url, str):
                return self._json(400, {"error": "Imagine lipsă."})
            match = UPLOAD_RE.match(data_url)
            if not match:
                return self._json(400, {"error": "Format de imagine nesuportat."})
            kind, payload = match.group(1), match.group(2)
            try:
                raw = base64.b64decode(payload, validate=False)
            except (binascii.Error, ValueError):
                return self._json(400, {"error": "Imagine invalidă."})
            if not raw:
                return self._json(400, {"error": "Imagine goală."})
            if len(raw) > 12 * 1024 * 1024:
                return self._json(413, {"error": "Imaginea este prea mare (max 12 MB)."})
            try:
                rel_path = safe_write_upload(raw, UPLOAD_EXT[kind])
            except OSError as exc:
                return self._json(500, {"error": f"Nu am putut salva fișierul: {exc}"})
            return self._json(200, {"path": rel_path})

        return self._json(404, {"error": "Nu există."})

    def do_PUT(self) -> None:  # noqa: N802
        path = urlsplit(self.path).path
        if path != "/api/content":
            return self._json(404, {"error": "Nu există."})
        if not self._authorized():
            return self._json(401, {"error": "Neautentificat."})
        data = self._body_json()
        content = data.get("content") if isinstance(data, dict) else None
        if not isinstance(content, dict) or not isinstance(content.get("ro"), dict) or not isinstance(content.get("en"), dict):
            return self._json(400, {"error": "Conținut invalid."})
        try:
            write_content(content)
        except OSError as exc:
            return self._json(500, {"error": f"Nu am putut salva content.json: {exc}"})
        return self._json(200, {"ok": True})


def free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def port_in_use(port: int) -> bool:
    for family, host in ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1")):
        try:
            with socket.socket(family, socket.SOCK_STREAM) as sock:
                sock.settimeout(0.25)
                if sock.connect_ex((host, port)) == 0:
                    return True
        except OSError:
            pass
    for family, address in ((socket.AF_INET, ("0.0.0.0", port)), (socket.AF_INET6, ("::", port))):
        try:
            with socket.socket(family, socket.SOCK_STREAM) as sock:
                if os.name == "nt" and hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
                    sock.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
                sock.bind(address)
        except OSError:
            return True
    return False


def find_node() -> str | None:
    found = shutil.which("node")
    if found and os.path.isfile(found):
        return found
    candidates: list[str] = []
    if os.name == "nt":
        for base in (os.environ.get("ProgramFiles"), os.environ.get("ProgramFiles(x86)"), os.environ.get("LOCALAPPDATA")):
            if base:
                candidates.append(os.path.join(base, "nodejs", "node.exe"))
        candidates.append(r"C:\Program Files\nodejs\node.exe")
    for candidate in candidates:
        if candidate and os.path.isfile(candidate):
            return candidate
    return None


def wait_for_server(url: str, proc: subprocess.Popen, timeout: float = 120.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        if proc.poll() is not None:
            raise RuntimeError("Next dev s-a oprit înainte să fie gata.")
        try:
            with urllib.request.urlopen(url, timeout=30) as response:
                body = response.read()
                if response.status == 200 and b"administrare" in body:
                    return
        except Exception:
            pass
        time.sleep(0.4)
    raise RuntimeError("Next dev nu a răspuns la timp.")


def stop_process(proc: subprocess.Popen) -> None:
    if proc.poll() is not None:
        return
    if os.name == "nt":
        try:
            subprocess.run(
                ["taskkill", "/PID", str(proc.pid), "/T", "/F"],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False,
                timeout=15,
            )
        except Exception:
            try:
                proc.kill()
            except Exception:
                pass
    else:
        proc.terminate()
        try:
            proc.wait(timeout=8)
        except Exception:
            proc.kill()


def main() -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    next_bin = ROOT / "node_modules" / "next" / "dist" / "bin" / "next"
    if not next_bin.exists():
        print("[admin] Nu găsesc Next.js. Rulează mai întâi 'npm install' în folderul proiectului.")
        return 1
    node = find_node()
    if not node:
        print("[admin] Nu găsesc Node.js. Instalează Node.js sau adaugă-l în PATH.")
        return 1

    try:
        if not CONTENT_FILE.exists():
            write_content({})
    except OSError as exc:
        print(f"[admin] Nu pot scrie public/content.json: {exc}")
        return 1

    api_port = free_port()
    try:
        httpd = ThreadingHTTPServer(("127.0.0.1", api_port), Handler)
    except OSError as exc:
        print(f"[admin] Nu pot porni serverul API local: {exc}")
        return 1
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    next_port = 3000 if not port_in_use(3000) else free_port()
    env = os.environ.copy()
    env.pop("NEXT_PUBLIC_BASE_PATH", None)
    env["LOCAL_ADMIN"] = "1"
    env["NEXT_PUBLIC_ADMIN_API"] = f"http://127.0.0.1:{api_port}"
    env.setdefault("NEXT_TELEMETRY_DISABLED", "1")
    no_open = "--no-open" in sys.argv or os.environ.get("CYBERCRAFT_ADMIN_NO_OPEN") == "1"

    cmd = [node, str(next_bin), "dev", "-p", str(next_port)]
    popen_kwargs: dict = {"cwd": str(ROOT), "env": env}
    if os.name == "nt":
        popen_kwargs["creationflags"] = getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)

    print("[admin] Pornesc site-ul local cu editorul...")
    proc = subprocess.Popen(cmd, **popen_kwargs)
    admin_url = f"http://localhost:{next_port}/admin"
    site_url = f"http://localhost:{next_port}/"
    code = 0
    try:
        wait_for_server(admin_url, proc)
        print("[admin] Gata!")
        print(f"[admin] Editor:  {admin_url}")
        print(f"[admin] Site:    {site_url}")
        print(f"[admin] Salvează: {CONTENT_FILE}")
        print(f"[admin] Poze:    {UPLOADS_DIR}")
        print("[admin] Apasă Ctrl+C pentru a opri.", flush=True)
        if not no_open:
            try:
                webbrowser.open(admin_url)
            except Exception:
                pass
        while proc.poll() is None:
            time.sleep(0.25)
    except KeyboardInterrupt:
        print("\n[admin] Opresc serverul local...")
    except Exception as exc:
        print(f"[admin] Eroare: {exc}")
        code = 1
    finally:
        stop_process(proc)
        httpd.shutdown()
        httpd.server_close()
    return code


if __name__ == "__main__":
    raise SystemExit(main())
