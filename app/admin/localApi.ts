import type { SiteContent } from '../LanguageProvider'

const API = process.env.NEXT_PUBLIC_ADMIN_API || ''

export const hasLocalAdmin = Boolean(API)

let token = ''
let imagesPromise: Promise<string[]> | null = null

async function request<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API) throw new Error('Serverul local nu este pornit. Rulează „python tools/admin.py”.')
  let response: Response
  try {
    response = await fetch(API + path, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    })
  } catch {
    throw new Error('Nu pot contacta serverul local. Rulează „python tools/admin.py” și încearcă din nou.')
  }
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const message = payload && typeof payload.error === 'string' ? payload.error : ''
    throw new Error(message || `Eroare ${response.status}.`)
  }
  return payload as T
}

export async function adminLogin(password: string) {
  const result = await request<{ token: string }>('/api/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  })
  token = result.token
  imagesPromise = null
}

export async function adminChangePassword(currentPassword: string, newPassword: string) {
  await request('/api/password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  })
}

export async function adminSaveContent(content: SiteContent) {
  await request('/api/content', {
    method: 'PUT',
    body: JSON.stringify({ content }),
  })
}

export function adminSaveContentKeepalive(content: SiteContent) {
  if (!API || !token) return
  try {
    const body = JSON.stringify({ content })
    if (body.length < 60000) {
      fetch(API + '/api/content', {
        method: 'PUT',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body,
      }).catch(() => {})
    } else if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon(
        `${API}/api/content?token=${encodeURIComponent(token)}`,
        new Blob([body], { type: 'application/json' }),
      )
    }
  } catch { /* ignore */ }
}

export async function adminResetContent() {
  await request('/api/content/reset', { method: 'POST', body: '{}' })
}

export async function adminUploadImage(dataUrl: string, name: string) {
  const result = await request<{ path: string }>('/api/upload', {
    method: 'POST',
    body: JSON.stringify({ dataUrl, name }),
  })
  imagesPromise = null
  return result.path
}

export async function adminListImages(force = false) {
  if (!API || !token) return []
  if (!imagesPromise || force) {
    imagesPromise = request<{ images: string[] }>('/api/images')
      .then(result => (Array.isArray(result.images) ? result.images : []))
      .catch(() => {
        imagesPromise = null
        return []
      })
  }
  return imagesPromise
}
