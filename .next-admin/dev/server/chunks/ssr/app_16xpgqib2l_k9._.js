(()=>{"use strict";module.exports=["[project]/app/admin/localApi.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "adminChangePassword",
    ()=>adminChangePassword,
    "adminListImages",
    ()=>adminListImages,
    "adminLogin",
    ()=>adminLogin,
    "adminResetContent",
    ()=>adminResetContent,
    "adminSaveContent",
    ()=>adminSaveContent,
    "adminSaveContentKeepalive",
    ()=>adminSaveContentKeepalive,
    "adminUploadImage",
    ()=>adminUploadImage,
    "hasLocalAdmin",
    ()=>hasLocalAdmin
]);
const API = ("TURBOPACK compile-time value", "http://127.0.0.1:58998") || '';
const hasLocalAdmin = Boolean(API);
let token = '';
let imagesPromise = null;
async function request(path, options = {}) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    let response;
    try {
        response = await fetch(API + path, {
            ...options,
            headers: {
                ...options.body ? {
                    'Content-Type': 'application/json'
                } : {},
                ...token ? {
                    Authorization: `Bearer ${token}`
                } : {},
                ...options.headers || {}
            }
        });
    } catch  {
        throw new Error('Nu pot contacta serverul local. Rulează „python tools/admin.py” și încearcă din nou.');
    }
    const payload = await response.json().catch(()=>null);
    if (!response.ok) {
        const message = payload && typeof payload.error === 'string' ? payload.error : '';
        throw new Error(message || `Eroare ${response.status}.`);
    }
    return payload;
}
async function adminLogin(password) {
    const result = await request('/api/login', {
        method: 'POST',
        body: JSON.stringify({
            password
        })
    });
    token = result.token;
    imagesPromise = null;
}
async function adminChangePassword(currentPassword, newPassword) {
    await request('/api/password', {
        method: 'POST',
        body: JSON.stringify({
            currentPassword,
            newPassword
        })
    });
}
async function adminSaveContent(content) {
    await request('/api/content', {
        method: 'PUT',
        body: JSON.stringify({
            content
        })
    });
}
function adminSaveContentKeepalive(content) {
    if (!API || !token) return;
    try {
        const body = JSON.stringify({
            content
        });
        if (body.length < 60000) {
            fetch(API + '/api/content', {
                method: 'PUT',
                keepalive: true,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body
            }).catch(()=>{});
        } else if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            navigator.sendBeacon(`${API}/api/content?token=${encodeURIComponent(token)}`, new Blob([
                body
            ], {
                type: 'application/json'
            }));
        }
    } catch  {}
}
async function adminResetContent() {
    await request('/api/content/reset', {
        method: 'POST',
        body: '{}'
    });
}
async function adminUploadImage(dataUrl, name) {
    const result = await request('/api/upload', {
        method: 'POST',
        body: JSON.stringify({
            dataUrl,
            name
        })
    });
    imagesPromise = null;
    return result.path;
}
async function adminListImages(force = false) {
    if (!API || !token) return [];
    if (!imagesPromise || force) {
        imagesPromise = request('/api/images').then((result)=>Array.isArray(result.images) ? result.images : []).catch(()=>{
            imagesPromise = null;
            return [];
        });
    }
    return imagesPromise;
}
}),"[project]/app/admin/page.local.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Admin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/LanguageProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assetUrl$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/assetUrl.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/localApi.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const KNOWN_IMAGES = [
    '/scene-0.webp',
    '/scene-1.webp',
    '/scene-2.webp',
    '/scene-3.webp',
    '/starter-bot.webp',
    '/path-tracking.webp',
    '/contact-envelope.webp',
    '/moon.jpg'
];
const TABS = [
    'general',
    'home',
    'team',
    'projects',
    'contact',
    'kit',
    'sponsorship',
    'legal',
    'password'
];
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
function labelFor(key) {
    return key.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').toLowerCase();
}
function isPhotoKey(key, value) {
    if (/alt$/i.test(key) || /label|title/i.test(key)) return false;
    if (!/photo|image|poster|thumb/i.test(key)) return false;
    return value === '' || /^(\/|https?:|data:|blob:)/i.test(value);
}
function newArrayItem(name, sample) {
    const key = name.replace(/\s*\d+$/, '').toLowerCase();
    if (key === 'members') return {
        name: '',
        role: '',
        photo: ''
    };
    if (key === 'socials') return {
        name: '',
        handle: '',
        url: ''
    };
    if (key === 'departments') return {
        id: '',
        name: '',
        description: '',
        photo: '',
        members: []
    };
    if (key === 'projects' || key === 'items') return {
        title: '',
        tag: '',
        year: '',
        description: '',
        photo: '',
        photoAlt: '',
        videoPoster: '',
        videoAlt: '',
        videoUrl: '',
        exploreUrl: '',
        sourceUrl: ''
    };
    if (Array.isArray(sample)) return sample.map(()=>'');
    if (sample && typeof sample === 'object') return Object.fromEntries(Object.keys(sample).map((k)=>[
            k,
            ''
        ]));
    return '';
}
function isLongText(key) {
    return /description|lead|intro|body|text|copy|note|statement|voice|mark/i.test(key);
}
function compressImage(file) {
    return new Promise((resolve, reject)=>{
        const reader = new FileReader();
        reader.onerror = ()=>reject(new Error('Fișierul nu a putut fi citit.'));
        reader.onload = ()=>{
            const img = new Image();
            img.onerror = ()=>reject(new Error('Imaginea nu este validă.'));
            img.onload = ()=>{
                const max = 900;
                const scale = Math.min(1, max / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const context = canvas.getContext('2d');
                if (!context) return reject(new Error('Canvas indisponibil.'));
                context.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/webp', 0.76));
            };
            img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
    });
}
function PhotoField({ value, onChange }) {
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [images, setImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(KNOWN_IMAGES);
    const known = images.includes(value);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let cancelled = false;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminListImages"])().then((list)=>{
            if (!cancelled && list.length) setImages(Array.from(new Set([
                ...list,
                ...KNOWN_IMAGES
            ])));
        });
        return ()=>{
            cancelled = true;
        };
    }, []);
    async function refreshImages() {
        const list = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminListImages"])(true);
        if (list.length) setImages(Array.from(new Set([
            ...list,
            ...KNOWN_IMAGES
        ])));
    }
    async function onFile(event) {
        const file = event.target.files?.[0];
        if (!file) return;
        try {
            setError('');
            const dataUrl = await compressImage(file);
            try {
                const path = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminUploadImage"])(dataUrl, file.name);
                onChange(path);
                await refreshImages();
            } catch (uploadError) {
                onChange(dataUrl);
                const reason = uploadError instanceof Error ? uploadError.message : 'Fișierul nu a putut fi salvat.';
                setError(`${reason} Poza a fost incorporată în content.json.`);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Eroare la încărcare.');
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "admin-field",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: "Poză / imagine"
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 112,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "admin-image-row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-thumb",
                        children: value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: value.startsWith('data:') || value.startsWith('http') ? value : (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assetUrl$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["assetUrl"])(value),
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/app/admin/page.local.tsx",
                            lineNumber: 114,
                            columnNumber: 45
                        }, this) : '—'
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 114,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: known ? value : '__custom',
                                onChange: (event)=>{
                                    if (event.target.value !== '__custom') onChange(event.target.value);
                                },
                                children: [
                                    images.map((src)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: src,
                                            children: src
                                        }, src, false, {
                                            fileName: "[project]/app/admin/page.local.tsx",
                                            lineNumber: 119,
                                            columnNumber: 30
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "__custom",
                                        children: known ? 'Personalizat…' : 'Cale personalizată / URL'
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 120,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 116,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: value,
                                onChange: (event)=>onChange(event.target.value),
                                placeholder: "/poza-mea.webp sau https://…"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 122,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 115,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "admin-btn small",
                        style: {
                            cursor: 'pointer'
                        },
                        children: [
                            "Încarcă",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "file",
                                accept: "image/*",
                                hidden: true,
                                onChange: onFile
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 126,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 124,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 113,
                columnNumber: 5
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "admin-note",
                style: {
                    color: '#fca5a5'
                },
                children: error
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 129,
                columnNumber: 15
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/page.local.tsx",
        lineNumber: 111,
        columnNumber: 10
    }, this);
}
function Editor({ value, onChange, name }) {
    if (Array.isArray(value)) {
        const isObjectList = value.length > 0 && value[0] && typeof value[0] === 'object' && !Array.isArray(value[0]);
        const emptyItem = ()=>newArrayItem(name, value[0]);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "admin-group-title",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "admin-label",
                            children: [
                                labelFor(name),
                                " (",
                                value.length,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/page.local.tsx",
                            lineNumber: 139,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "admin-btn small",
                            onClick: ()=>onChange([
                                    ...value,
                                    emptyItem()
                                ]),
                            children: "+ Adaugă"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/page.local.tsx",
                            lineNumber: 140,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/page.local.tsx",
                    lineNumber: 138,
                    columnNumber: 7
                }, this),
                value.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-item",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "admin-group-title",
                                style: {
                                    marginBottom: 12
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "admin-label",
                                        children: [
                                            labelFor(name),
                                            " #",
                                            index + 1,
                                            isObjectList && item.name ? ` — ${item.name}` : ''
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "admin-btn small danger",
                                        onClick: ()=>onChange(value.filter((_, i)=>i !== index)),
                                        children: "Șterge"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
                                value: item,
                                name: `${name} ${index + 1}`,
                                onChange: (next)=>onChange(value.map((current, i)=>i === index ? next : current))
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, index, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/app/admin/page.local.tsx",
            lineNumber: 137,
            columnNumber: 12
        }, this);
    }
    if (value && typeof value === 'object') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "admin-group",
            children: [
                name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "admin-group-title",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "admin-label",
                        children: labelFor(name)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 160,
                        columnNumber: 50
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/admin/page.local.tsx",
                    lineNumber: 160,
                    columnNumber: 16
                }, this),
                Object.entries(value).map(([key, field])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
                        name: key,
                        value: field,
                        onChange: (next)=>onChange({
                                ...value,
                                [key]: next
                            })
                    }, key, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/app/admin/page.local.tsx",
            lineNumber: 159,
            columnNumber: 12
        }, this);
    }
    if (typeof value === 'string') {
        if (isPhotoKey(name, value)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PhotoField, {
            value: value,
            onChange: onChange
        }, void 0, false, {
            fileName: "[project]/app/admin/page.local.tsx",
            lineNumber: 173,
            columnNumber: 41
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "admin-field",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: labelFor(name)
                }, void 0, false, {
                    fileName: "[project]/app/admin/page.local.tsx",
                    lineNumber: 175,
                    columnNumber: 7
                }, this),
                isLongText(name) || value.length > 90 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    value: value,
                    onChange: (event)=>onChange(event.target.value)
                }, void 0, false, {
                    fileName: "[project]/app/admin/page.local.tsx",
                    lineNumber: 177,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: value,
                    onChange: (event)=>onChange(event.target.value)
                }, void 0, false, {
                    fileName: "[project]/app/admin/page.local.tsx",
                    lineNumber: 178,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/admin/page.local.tsx",
            lineNumber: 174,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "admin-field",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: labelFor(name)
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 182,
                columnNumber: 39
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                value: String(value ?? ''),
                onChange: (event)=>onChange(event.target.value)
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 182,
                columnNumber: 70
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/page.local.tsx",
        lineNumber: 182,
        columnNumber: 10
    }, this);
}
function Admin() {
    const { lang, setLang, content, settings, saveContent, resetContent, importContent, exportContent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [unlocked, setUnlocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [newPassword, setNewPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('general');
    const [editLang, setEditLang] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(lang);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const importRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const saveTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pendingContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flushSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        if (saveTimer.current) {
            clearTimeout(saveTimer.current);
            saveTimer.current = null;
        }
        const next = pendingContent.current;
        pendingContent.current = null;
        if (!next) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminSaveContent"])(next);
            setStatus('Salvat în public/content.json.');
            setError('');
        } catch (err) {
            setStatus('');
            setError(err instanceof Error ? err.message : 'Nu am putut salva public/content.json.');
        }
    }, []);
    const persist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((next)=>{
        saveContent(next);
        pendingContent.current = next;
        setError('');
        setStatus('Se salvează…');
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(()=>{
            void flushSave();
        }, 350);
    }, [
        saveContent,
        flushSave
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onHide = ()=>{
            if (saveTimer.current) {
                clearTimeout(saveTimer.current);
                saveTimer.current = null;
            }
            const next = pendingContent.current;
            pendingContent.current = null;
            if (next) (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminSaveContentKeepalive"])(next);
        };
        window.addEventListener('pagehide', onHide);
        return ()=>{
            window.removeEventListener('pagehide', onHide);
            onHide();
        };
    }, []);
    async function login(event) {
        event.preventDefault();
        setError('');
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminLogin"])(password);
            setUnlocked(true);
            setPassword('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Parolă greșită.');
        }
    }
    function patchSection(section, next) {
        const draft = clone(content);
        if (section === 'settings') draft.settings = next;
        else if (section === 'general') {
            draft[editLang].nav = next.nav;
            draft[editLang].footer = next.footer;
        } else {
            draft[editLang][section] = next;
        }
        persist(draft);
    }
    function downloadJson() {
        const blob = new Blob([
            exportContent()
        ], {
            type: 'application/json'
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'content.json';
        link.click();
        URL.revokeObjectURL(url);
        setStatus('Am descărcat content.json (este salvat și în public/content.json).');
    }
    function uploadJson(event) {
        const file = event.target.files?.[0];
        if (!file) return;
        setError('');
        file.text().then((raw)=>{
            const next = importContent(raw);
            if (!next) {
                setStatus('');
                setError('Fișier JSON invalid.');
                return;
            }
            persist(next);
        }).catch(()=>setError('Fișierul nu a putut fi citit.'));
        event.target.value = '';
    }
    async function changePassword(event) {
        event.preventDefault();
        setError('');
        if (newPassword.length < 8) return setError('Parola nouă trebuie să aibă cel puțin 8 caractere.');
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminChangePassword"])(password, newPassword);
            setPassword('');
            setNewPassword('');
            setStatus('Parola a fost schimbată.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Parola nu a putut fi schimbată.');
        }
    }
    async function resetAll() {
        if (saveTimer.current) {
            clearTimeout(saveTimer.current);
            saveTimer.current = null;
        }
        pendingContent.current = null;
        resetContent();
        setError('');
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminResetContent"])();
            setStatus('Conținutul a fost resetat la valorile inițiale.');
        } catch (err) {
            setStatus('');
            setError(err instanceof Error ? err.message : 'Nu am putut reseta public/content.json.');
        }
    }
    const editing = content[editLang];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "admin-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "admin-title",
                children: "administrare"
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 330,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "admin-sub",
                children: "Editează texte, departamente, membri, proiecte, linkuri și imagini."
            }, void 0, false, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 331,
                columnNumber: 5
            }, this),
            !unlocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "admin-login",
                onSubmit: login,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: "Parolă administrator"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 335,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "password",
                                value: password,
                                onChange: (event)=>setPassword(event.target.value),
                                autoComplete: "current-password",
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 336,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 334,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-row",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            className: "admin-btn primary",
                            children: "Intră"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/page.local.tsx",
                            lineNumber: 339,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 338,
                        columnNumber: 7
                    }, this),
                    !__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$localApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasLocalAdmin"] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "admin-note",
                        children: [
                            "Rulează ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "python tools/admin.py"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 341,
                                columnNumber: 60
                            }, this),
                            " și deschide pagina afișată de script."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 341,
                        columnNumber: 26
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "admin-note",
                        style: {
                            color: '#fca5a5'
                        },
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 342,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 333,
                columnNumber: 18
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "admin-panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-row",
                        style: {
                            marginTop: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "admin-label",
                                children: "Editezi limba:"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 345,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `admin-btn small ${editLang === 'ro' ? 'primary' : ''}`,
                                onClick: ()=>setEditLang('ro'),
                                children: "Română"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 346,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `admin-btn small ${editLang === 'en' ? 'primary' : ''}`,
                                onClick: ()=>setEditLang('en'),
                                children: "English"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 347,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "admin-btn small",
                                onClick: ()=>{
                                    setLang(editLang);
                                    window.scrollTo(0, 0);
                                },
                                children: [
                                    "Vezi site-ul în ",
                                    editLang
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 348,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 344,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-tabs",
                        role: "tablist",
                        children: TABS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": tab === item,
                                onClick: ()=>{
                                    setTab(item);
                                    setStatus('');
                                    setError('');
                                },
                                children: item
                            }, item, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 353,
                                columnNumber: 11
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 351,
                        columnNumber: 7
                    }, this),
                    tab === 'password' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: changePassword,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "admin-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: "Parola actuală"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 361,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "password",
                                        value: password,
                                        onChange: (event)=>setPassword(event.target.value),
                                        autoComplete: "current-password",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 362,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 360,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "admin-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: "Parolă nouă (minim 8 caractere)"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 365,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "password",
                                        value: newPassword,
                                        onChange: (event)=>setNewPassword(event.target.value),
                                        minLength: 8,
                                        autoComplete: "new-password",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/page.local.tsx",
                                        lineNumber: 366,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 364,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                className: "admin-btn primary",
                                children: "Schimbă parola"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 368,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 359,
                        columnNumber: 29
                    }, this) : tab === 'general' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
                                value: {
                                    copyright: settings.copyright,
                                    program: settings.program,
                                    school: settings.school
                                },
                                name: "settings",
                                onChange: (next)=>patchSection('settings', {
                                        ...settings,
                                        ...next
                                    })
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 370,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
                                value: {
                                    nav: editing.nav,
                                    footer: editing.footer
                                },
                                name: "general",
                                onChange: (next)=>patchSection('general', next)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 375,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 369,
                        columnNumber: 37
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
                        value: editing[tab],
                        name: tab,
                        onChange: (next)=>patchSection(tab, next)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 376,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "admin-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "admin-btn primary",
                                onClick: downloadJson,
                                children: "Exportă content.json"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 379,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "admin-btn",
                                onClick: ()=>importRef.current?.click(),
                                children: "Importă content.json"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 380,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "admin-btn danger",
                                onClick: resetAll,
                                children: "Resetează"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 381,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                ref: importRef,
                                type: "file",
                                accept: "application/json,.json",
                                hidden: true,
                                onChange: uploadJson
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 382,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 378,
                        columnNumber: 7
                    }, this),
                    status && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "admin-status",
                        children: status
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 384,
                        columnNumber: 18
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "admin-note",
                        style: {
                            color: '#fca5a5'
                        },
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 385,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "admin-note",
                        style: {
                            marginTop: 18
                        },
                        children: [
                            "Modificările se salvează automat în ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "public/content.json"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 387,
                                columnNumber: 45
                            }, this),
                            ", iar pozele încărcate în ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "public/uploads/"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 387,
                                columnNumber: 103
                            }, this),
                            ". Pagina aceasta există doar când pornești unealta locală ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "python tools/admin.py"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 388,
                                columnNumber: 65
                            }, this),
                            "; build-ul publicat nu include ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "/admin"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/page.local.tsx",
                                lineNumber: 388,
                                columnNumber: 130
                            }, this),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/page.local.tsx",
                        lineNumber: 386,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/page.local.tsx",
                lineNumber: 343,
                columnNumber: 15
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/page.local.tsx",
        lineNumber: 329,
        columnNumber: 10
    }, this);
}
}),"[project]/app/assetUrl.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assetUrl",
    ()=>assetUrl
]);
function assetUrl(path) {
    if (!path) return '';
    if (/^(data:|https?:|blob:)/i.test(path)) return path;
    const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
    return base + (path.startsWith('/') ? path : '/' + path);
}
})];})()

//# sourceMappingURL=app_16xpgqib2l_k9._.js.map