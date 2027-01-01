(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/app/Ambience.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Ambience",
    ()=>Ambience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
const track = (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || '') + '/cosmic-city.mp3';
function createPlayer() {
    const audio = new Audio();
    audio.preload = 'none';
    audio.loop = true;
    audio.src = track;
    // Stream the long recording through a gain node. This also fades on phones
    // where the media element's volume is controlled by the operating system.
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0;
    context.createMediaElementSource(audio).connect(gain).connect(context.destination);
    let pauseTimer;
    let attempt = 0;
    return {
        play (onPlaying, onBlocked) {
            window.clearTimeout(pauseTimer);
            const id = ++attempt;
            const failed = ()=>{
                if (id !== attempt) return;
                ++attempt;
                audio.pause();
                onBlocked();
            };
            // A scroll alone may not grant audio permission. Some browsers leave
            // resume() pending instead of rejecting it.
            if (context.state !== 'running') {
                window.setTimeout(()=>{
                    if (context.state !== 'running') failed();
                }, 700);
            }
            Promise.all([
                context.resume(),
                audio.play()
            ]).then(()=>{
                if (id !== attempt) return;
                gain.gain.setTargetAtTime(.42, context.currentTime, .35);
                onPlaying();
            }, failed);
        },
        pause () {
            ++attempt;
            window.clearTimeout(pauseTimer);
            gain.gain.setTargetAtTime(0, context.currentTime, .14);
            pauseTimer = window.setTimeout(()=>audio.pause(), 850);
        },
        dispose () {
            ++attempt;
            window.clearTimeout(pauseTimer);
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            void context.close();
        }
    };
}
function Ambience({ active }) {
    _s();
    const player = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const muted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Ambience.useCallback[start]": ()=>{
            player.current ??= createPlayer();
            player.current.play({
                "Ambience.useCallback[start]": ()=>setPlaying(true)
            }["Ambience.useCallback[start]"], {
                "Ambience.useCallback[start]": ()=>setPlaying(false)
            }["Ambience.useCallback[start]"]);
        }
    }["Ambience.useCallback[start]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Ambience.useEffect": ()=>{
            if (active && !muted.current) start();
            else {
                player.current?.pause();
                setPlaying(false);
            }
        }
    }["Ambience.useEffect"], [
        active,
        start
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Ambience.useEffect": ()=>({
                "Ambience.useEffect": ()=>{
                    player.current?.dispose();
                    player.current = null;
                }
            })["Ambience.useEffect"]
    }["Ambience.useEffect"], []);
    if (!active) return null;
    const label = playing ? 'Mute ambience' : 'Play ambience';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "sound-toggle",
        "aria-label": label,
        title: label,
        onClick: ()=>{
            muted.current = playing;
            if (playing) {
                player.current?.pause();
                setPlaying(false);
            } else {
                start();
            }
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M3 9h4l5-4v14l-5-4H3z"
                }, void 0, false, {
                    fileName: "[project]/app/Ambience.tsx",
                    lineNumber: 98,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: playing ? 'M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12' : 'm16 10 5 5m0-5-5 5'
                }, void 0, false, {
                    fileName: "[project]/app/Ambience.tsx",
                    lineNumber: 99,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/Ambience.tsx",
            lineNumber: 96,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/Ambience.tsx",
        lineNumber: 85,
        columnNumber: 10
    }, this);
}
_s(Ambience, "nStSCoExaBpnYZZQvfxcL8JTePw=");
_c = Ambience;
var _c;
__turbopack_context__.k.register(_c, "Ambience");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/Footer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$TechText$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/TechText.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/LanguageProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Footer() {
    _s();
    const { lang, setLang, t, settings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "site-footer",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "footer-inner",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footer-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "footer-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Footer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "footer-links",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/brand-kit",
                                                children: t.footer.kit
                                            }, void 0, false, {
                                                fileName: "[project]/app/Footer.tsx",
                                                lineNumber: 17,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/Footer.tsx",
                                            lineNumber: 17,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/sponsorship",
                                                children: t.footer.sponsorship
                                            }, void 0, false, {
                                                fileName: "[project]/app/Footer.tsx",
                                                lineNumber: 18,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/Footer.tsx",
                                            lineNumber: 18,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/legal",
                                                children: t.footer.legal
                                            }, void 0, false, {
                                                fileName: "[project]/app/Footer.tsx",
                                                lineNumber: 19,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/Footer.tsx",
                                            lineNumber: 19,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setLang(lang === 'ro' ? 'en' : 'ro'),
                                                "aria-label": t.footer.switchLabel,
                                                children: t.footer.switch
                                            }, void 0, false, {
                                                fileName: "[project]/app/Footer.tsx",
                                                lineNumber: 21,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/Footer.tsx",
                                            lineNumber: 20,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/Footer.tsx",
                                    lineNumber: 16,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/Footer.tsx",
                                lineNumber: 15,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "footer-copy",
                                children: settings.copyright
                            }, void 0, false, {
                                fileName: "[project]/app/Footer.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/Footer.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "footer-mark",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$TechText$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            text: "CYBERCRAFT",
                            fontWeight: 400,
                            fontSize: 160,
                            letterSpacing: 0,
                            align: "center",
                            accentColor: "#a7ceff",
                            reveal: "letter",
                            dashLength: 4,
                            dashGap: 2,
                            specks: 15,
                            intro: "none",
                            introDuration: 2,
                            clickKick: true,
                            guides: false
                        }, void 0, false, {
                            fileName: "[project]/app/Footer.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/Footer.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Footer.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/Footer.tsx",
            lineNumber: 12,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/Footer.tsx",
        lineNumber: 11,
        columnNumber: 10
    }, this);
}
_s(Footer, "QDT6baHzOp6cpsPtL/7WZo47lvM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/TechText.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const LABEL_FONT = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const FALLOFF_STEPS = 8;
const SPRING = 320;
const INHERIT = /^(currentcolor|inherit)$/i;
const INTRO_DELAY = 0.15;
const KICK_DECAY = 0.62;
const approach = (current, target, dt, seconds)=>current + (target - current) * (1 - Math.exp(-dt / seconds));
const clamp01 = (value)=>Math.min(1, Math.max(0, Number(value) || 0));
const smoothstep = (edge0, edge1, value)=>{
    const t = clamp01((value - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
};
const noise = (...values)=>{
    let h = 2166136261;
    for (const value of values){
        h = Math.imul(h ^ (value | 0), 16777619);
        h ^= h >>> 13;
        h = Math.imul(h, 0x5bd1e995);
        h ^= h >>> 15;
    }
    return (h >>> 0) / 4294967296;
};
const signed = (value)=>value > 0 ? `+${value}` : value < 0 ? `−${-value}` : '0';
const TechText = ({ text = 'React Bits', fontFamily = '', fontWeight = 600, fontSize = 150, letterSpacing = -0.05, color = 'currentColor', accentColor = 'currentColor', align = 'center', reach = 200, softness = 0.7, dashLength = 4, dashGap = 2, strokeWidth = 1.5, lineStyle = 'dashed', reveal = 'letter', specks = 15, selection = true, labels = true, draggable = true, bounce = 0.4, sweep = true, speed = 1, clickKick = true, intro = 'none', introDuration = 2, guides = false, className = '', style = undefined })=>{
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const settingsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        "TechText.useRef[wakeRef]": ()=>{}
    }["TechText.useRef[wakeRef]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TechText.useEffect": ()=>{
            settingsRef.current = {
                text,
                fontFamily,
                fontWeight,
                fontSize,
                letterSpacing,
                color,
                accentColor,
                align,
                reach,
                softness,
                dashLength,
                dashGap,
                strokeWidth,
                lineStyle,
                reveal,
                specks,
                selection,
                labels,
                draggable,
                bounce,
                sweep,
                speed,
                clickKick,
                intro,
                introDuration,
                guides
            };
            wakeRef.current();
        }
    }["TechText.useEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TechText.useEffect": ()=>{
            const container = containerRef.current;
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d');
            const scratch = document.createElement('canvas');
            const scratchCtx = scratch.getContext('2d');
            if (!container || !canvas || !ctx || !scratchCtx) return undefined;
            const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
            let width = 1;
            let height = 1;
            let dpr = 1;
            let raf = 0;
            let last = performance.now();
            let visible = false;
            let alive = true;
            let layoutKey = '';
            let sizeDirty = true;
            let requestedFont = '';
            let word = null;
            let glyphs = [];
            let presence = 0;
            let clock = 0;
            let pulse = 0;
            let placed = false;
            let dragging = -1;
            let cursor = '';
            let introClock = 0;
            let introKind = '';
            let introducing = false;
            let fontsReady = !document.fonts;
            let guideAlpha = 0;
            const kicks = [];
            const press = {
                x: 0,
                y: 0,
                time: 0,
                index: -1
            };
            const pointer = {
                x: 0,
                y: 0,
                inside: false
            };
            const grab = {
                x: 0,
                y: 0
            };
            const lens = {
                x: 0,
                y: 0
            };
            const frame = {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 0,
                alpha: 0,
                index: -1
            };
            const invalidateLayout = {
                "TechText.useEffect.invalidateLayout": ()=>{
                    layoutKey = '';
                    wakeRef.current();
                }
            }["TechText.useEffect.invalidateLayout"];
            const fontsLoaded = {
                "TechText.useEffect.fontsLoaded": ()=>{
                    fontsReady = true;
                    invalidateLayout();
                }
            }["TechText.useEffect.fontsLoaded"];
            const family = {
                "TechText.useEffect.family": (s)=>s.fontFamily || getComputedStyle(container).fontFamily || 'sans-serif'
            }["TechText.useEffect.family"];
            const fontFor = {
                "TechText.useEffect.fontFor": (s, size)=>`${s.fontWeight} ${size}px ${family(s)}`
            }["TechText.useEffect.fontFor"];
            const palette = {
                "TechText.useEffect.palette": (s)=>{
                    const current = getComputedStyle(container).color || '#000000';
                    const pick = {
                        "TechText.useEffect.palette.pick": (value)=>!value || INHERIT.test(String(value).trim()) ? current : value
                    }["TechText.useEffect.palette.pick"];
                    return {
                        ink: pick(s.color),
                        accent: pick(s.accentColor)
                    };
                }
            }["TechText.useEffect.palette"];
            const setFont = {
                "TechText.useEffect.setFont": (target, s, size)=>{
                    target.font = fontFor(s, size);
                    if ('letterSpacing' in target) target.letterSpacing = `${s.letterSpacing * size}px`;
                    target.textAlign = 'left';
                    target.textBaseline = 'alphabetic';
                }
            }["TechText.useEffect.setFont"];
            const sprite = {
                "TechText.useEffect.sprite": (s, view, glyph, stroke, ink)=>{
                    const pad = Math.ceil(s.strokeWidth * 2 + 4);
                    const left = glyph.box.x1 - pad;
                    const top = glyph.box.y1 - pad;
                    const w = glyph.box.x2 - glyph.box.x1 + pad * 2;
                    const h = glyph.box.y2 - glyph.box.y1 + pad * 2;
                    const image = document.createElement('canvas');
                    image.addEventListener('contextrestored', invalidateLayout);
                    image.width = Math.max(1, Math.ceil(w * dpr));
                    image.height = Math.max(1, Math.ceil(h * dpr));
                    const c = image.getContext('2d');
                    if (!c) return {
                        image,
                        left,
                        top
                    };
                    c.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
                    setFont(c, s, view.size);
                    if (stroke) {
                        c.lineJoin = 'round';
                        c.lineWidth = s.strokeWidth * 2;
                        c.lineCap = 'butt';
                        c.strokeStyle = ink;
                        if (s.lineStyle !== 'solid') c.setLineDash([
                            Math.max(1, s.dashLength),
                            Math.max(1, s.dashGap)
                        ]);
                        c.strokeText(glyph.char, glyph.x, view.baseline);
                        c.setLineDash([]);
                        c.globalCompositeOperation = 'destination-out';
                        c.fillStyle = '#000000';
                        c.fillText(glyph.char, glyph.x, view.baseline);
                        c.globalCompositeOperation = 'source-over';
                    } else {
                        c.fillStyle = ink;
                        c.fillText(glyph.char, glyph.x, view.baseline);
                    }
                    return {
                        image,
                        left,
                        top
                    };
                }
            }["TechText.useEffect.sprite"];
            const ensureLayout = {
                "TechText.useEffect.ensureLayout": (s, ink)=>{
                    const key = [
                        s.text,
                        family(s),
                        s.fontWeight,
                        s.fontSize,
                        s.letterSpacing,
                        s.align,
                        ink,
                        s.dashLength,
                        s.dashGap,
                        s.strokeWidth,
                        s.lineStyle,
                        width,
                        height,
                        dpr
                    ].join('|');
                    if (key === layoutKey && word) return word;
                    layoutKey = key;
                    const wanted = fontFor(s, 64);
                    if (document.fonts && wanted !== requestedFont) {
                        requestedFont = wanted;
                        document.fonts.load(wanted, s.text).then(invalidateLayout, invalidateLayout);
                    }
                    const probe = scratchCtx;
                    setFont(probe, s, s.fontSize);
                    let m = probe.measureText(s.text);
                    const fit = Math.min(1, width * 0.9 / Math.max(m.actualBoundingBoxLeft + m.actualBoundingBoxRight, 1), height * 0.66 / Math.max(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, 1));
                    const size = s.fontSize * fit;
                    setFont(probe, s, size);
                    m = probe.measureText(s.text);
                    const inkWidth = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
                    const inkHeight = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
                    const margin = width * 0.05;
                    const start = s.align === 'left' ? margin : s.align === 'right' ? width - margin - inkWidth : (width - inkWidth) / 2;
                    const x = start + m.actualBoundingBoxLeft;
                    const baseline = (height - inkHeight) / 2 + m.actualBoundingBoxAscent;
                    const xHeight = baseline - probe.measureText('x').actualBoundingBoxAscent;
                    const capHeight = baseline - probe.measureText('H').actualBoundingBoxAscent;
                    const ascender = baseline - probe.measureText('d').actualBoundingBoxAscent;
                    const descender = baseline + probe.measureText('p').actualBoundingBoxDescent;
                    const top = baseline - m.actualBoundingBoxAscent;
                    const bottom = baseline + m.actualBoundingBoxDescent;
                    const inkTop = Math.min(top, capHeight) - 2;
                    const inkBottom = Math.max(bottom, baseline) + 2;
                    const next = {
                        size,
                        baseline,
                        left: x - m.actualBoundingBoxLeft,
                        right: x + m.actualBoundingBoxRight,
                        top,
                        bottom,
                        lines: [
                            {
                                y: baseline,
                                label: 'baseline'
                            },
                            {
                                y: xHeight,
                                label: 'x-height'
                            },
                            {
                                y: capHeight,
                                label: 'cap height'
                            },
                            ...capHeight - ascender > Math.max(11, size * 0.06) ? [
                                {
                                    y: ascender,
                                    label: 'ascender'
                                }
                            ] : [],
                            {
                                y: descender,
                                label: 'descender'
                            }
                        ],
                        bands: [
                            {
                                y0: xHeight,
                                y1: baseline,
                                up: true,
                                order: 0
                            },
                            {
                                y0: capHeight,
                                y1: xHeight,
                                up: true,
                                order: 1
                            },
                            {
                                y0: inkTop,
                                y1: capHeight,
                                up: true,
                                order: 2
                            },
                            {
                                y0: baseline,
                                y1: inkBottom,
                                up: false,
                                order: 1
                            }
                        ].filter({
                            "TechText.useEffect.ensureLayout": (band)=>band.y1 - band.y0 > 0.5
                        }["TechText.useEffect.ensureLayout"])
                    };
                    word = next;
                    const chars = Array.from(s.text);
                    const previous = glyphs;
                    glyphs = [];
                    let prefix = '';
                    chars.forEach({
                        "TechText.useEffect.ensureLayout": (char, i)=>{
                            prefix += char;
                            const own = probe.measureText(char);
                            const gx = x + probe.measureText(prefix).width - own.width;
                            if (!char.trim()) return;
                            const base = {
                                char,
                                x: gx,
                                box: {
                                    x1: gx - own.actualBoundingBoxLeft,
                                    y1: baseline - own.actualBoundingBoxAscent,
                                    x2: gx + own.actualBoundingBoxRight,
                                    y2: baseline + own.actualBoundingBoxDescent
                                }
                            };
                            const kept = previous[glyphs.length];
                            const sameGlyph = kept?.char === char && kept.index === i;
                            glyphs.push({
                                ...base,
                                offset: sameGlyph ? kept.offset : {
                                    x: 0,
                                    y: 0
                                },
                                velocity: sameGlyph ? kept.velocity : {
                                    x: 0,
                                    y: 0
                                },
                                outline: sameGlyph ? kept.outline : 0,
                                shown: sameGlyph ? kept.shown : 1,
                                cells: null,
                                assembled: 0,
                                index: i,
                                fill: sprite(s, next, base, false, ink),
                                dashes: sprite(s, next, base, true, ink)
                            });
                        }
                    }["TechText.useEffect.ensureLayout"]);
                    if (dragging >= 0 && glyphs[dragging]?.index !== previous[dragging]?.index) dragging = -1;
                    if (frame.index >= 0 && glyphs[frame.index]?.char !== previous[frame.index]?.char) frame.index = -1;
                    return next;
                }
            }["TechText.useEffect.ensureLayout"];
            const glyphAt = {
                "TechText.useEffect.glyphAt": (x, y)=>{
                    if (!word || y < word.top - 24 || y > word.bottom + 24) return -1;
                    let best = -1;
                    let bestDistance = Infinity;
                    glyphs.forEach({
                        "TechText.useEffect.glyphAt": (glyph, i)=>{
                            const x1 = glyph.box.x1 + glyph.offset.x;
                            const x2 = glyph.box.x2 + glyph.offset.x;
                            const d = x < x1 ? x1 - x : x > x2 ? x - x2 : 0;
                            if (d < bestDistance) {
                                bestDistance = d;
                                best = i;
                            }
                        }
                    }["TechText.useEffect.glyphAt"]);
                    return bestDistance < 28 ? best : -1;
                }
            }["TechText.useEffect.glyphAt"];
            const falloff = {
                "TechText.useEffect.falloff": (target, cx, cy, radius, strength, softness)=>{
                    const inner = Math.min(1, Math.max(0, 1 - softness));
                    const gradient = target.createRadialGradient(cx, cy, 0, cx, cy, radius);
                    gradient.addColorStop(0, `rgba(0, 0, 0, ${strength})`);
                    if (inner > 0.995) {
                        gradient.addColorStop(0.995, `rgba(0, 0, 0, ${strength})`);
                        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                        return gradient;
                    }
                    for(let i = 0; i <= FALLOFF_STEPS; i++){
                        const t = i / FALLOFF_STEPS;
                        const eased = t * t * (3 - 2 * t);
                        gradient.addColorStop(inner + (1 - inner) * t, `rgba(0, 0, 0, ${strength * (1 - eased)})`);
                    }
                    return gradient;
                }
            }["TechText.useEffect.falloff"];
            const blit = {
                "TechText.useEffect.blit": (target, art, dx, dy, originX, originY)=>{
                    target.drawImage(art.image, Math.round((art.left + dx) * dpr - originX), Math.round((art.top + dy) * dpr - originY));
                }
            }["TechText.useEffect.blit"];
            const drawReveal = {
                "TechText.useEffect.drawReveal": (s)=>{
                    const radius = s.reach * dpr;
                    const cx = lens.x * dpr;
                    const cy = lens.y * dpr;
                    ctx.globalCompositeOperation = 'destination-out';
                    ctx.fillStyle = falloff(ctx, cx, cy, radius, presence, s.softness);
                    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
                    ctx.globalCompositeOperation = 'source-over';
                    const x0 = Math.max(0, Math.floor(cx - radius));
                    const y0 = Math.max(0, Math.floor(cy - radius));
                    const x1 = Math.min(canvas.width, Math.ceil(cx + radius));
                    const y1 = Math.min(canvas.height, Math.ceil(cy + radius));
                    if (x1 <= x0 || y1 <= y0) return;
                    const w = x1 - x0;
                    const h = y1 - y0;
                    if (scratch.width < w || scratch.height < h) {
                        scratch.width = Math.max(scratch.width, w);
                        scratch.height = Math.max(scratch.height, h);
                    }
                    scratchCtx.setTransform(1, 0, 0, 1, 0, 0);
                    scratchCtx.globalCompositeOperation = 'source-over';
                    scratchCtx.clearRect(0, 0, w, h);
                    for (const glyph of glyphs)blit(scratchCtx, glyph.dashes, glyph.offset.x, glyph.offset.y, x0, y0);
                    scratchCtx.globalCompositeOperation = 'destination-in';
                    scratchCtx.fillStyle = falloff(scratchCtx, cx - x0, cy - y0, radius, 1, s.softness);
                    scratchCtx.fillRect(0, 0, w, h);
                    scratchCtx.globalCompositeOperation = 'source-over';
                    ctx.globalAlpha = presence;
                    ctx.drawImage(scratch, 0, 0, w, h, x0, y0, w, h);
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawReveal"];
            const crisp = {
                "TechText.useEffect.crisp": (value)=>(Math.round(value * dpr) + 0.5) / dpr
            }["TechText.useEffect.crisp"];
            const perimeterPoint = {
                "TechText.useEffect.perimeterPoint": (distance, w, h)=>{
                    let d = (distance % (2 * (w + h)) + 2 * (w + h)) % (2 * (w + h));
                    if (d < w) return [
                        frame.x1 + d,
                        frame.y1,
                        0,
                        -1
                    ];
                    d -= w;
                    if (d < h) return [
                        frame.x2,
                        frame.y1 + d,
                        1,
                        0
                    ];
                    d -= h;
                    if (d < w) return [
                        frame.x2 - d,
                        frame.y2,
                        0,
                        1
                    ];
                    d -= w;
                    return [
                        frame.x1,
                        frame.y2 - d,
                        -1,
                        0
                    ];
                }
            }["TechText.useEffect.perimeterPoint"];
            const drawSpecks = {
                "TechText.useEffect.drawSpecks": (s, a, accent)=>{
                    const w = frame.x2 - frame.x1;
                    const h = frame.y2 - frame.y1;
                    if (w < 2 || h < 2) return;
                    const perimeter = 2 * (w + h);
                    const seed = frame.index + 1;
                    const grid = 3;
                    ctx.fillStyle = accent;
                    ctx.strokeStyle = accent;
                    for(let k = 0; k < s.specks; k++){
                        const period = 0.5 + noise(seed, k, 11) * 1.2;
                        const t = pulse / period + noise(seed, k, 17);
                        const cycle = Math.floor(t);
                        const life = t - cycle;
                        if (life > 0.7) continue;
                        const [px, py, nx, ny] = perimeterPoint(noise(seed, k, cycle) * perimeter, w, h);
                        const pick = noise(seed, k, cycle, 2);
                        const size = pick < 0.46 ? 2 : pick < 0.7 ? 3 : pick < 0.84 ? 5 : pick < 0.94 ? 8 : 11;
                        const large = size >= 8;
                        const out = (large ? 9 : 4) + Math.floor(noise(seed, k, cycle, 1) * 5) * grid;
                        const x = frame.x1 + Math.round((px + nx * out - frame.x1) / grid) * grid;
                        const y = frame.y1 + Math.round((py + ny * out - frame.y1) / grid) * grid;
                        const tone = noise(seed, k, cycle, 3);
                        const blink = life < 0.06 || life > 0.32 && life < 0.36 ? 0.35 : 1;
                        const alpha = a * (large ? 0.3 + 0.4 * tone : 0.3 + 0.6 * tone) * blink;
                        const left = Math.round(x - size / 2);
                        const top = Math.round(y - size / 2);
                        ctx.globalAlpha = alpha;
                        if (tone < 0.26 || large && tone < 0.78) {
                            ctx.strokeRect(left + 0.5, top + 0.5, size, size);
                            if (large && tone > 0.5) ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
                        } else {
                            ctx.fillRect(left, top, size, size);
                        }
                    }
                    for(let j = 0; j < 2; j++){
                        const head = (pulse * 0.42 * s.speed + j * 0.5) * perimeter;
                        for(let i = 0; i < 4; i++){
                            const [x, y] = perimeterPoint(head - i * 6, w, h);
                            const size = i === 0 ? 3 : 2;
                            ctx.globalAlpha = a * [
                                0.95,
                                0.55,
                                0.32,
                                0.16
                            ][i];
                            ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
                        }
                    }
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawSpecks"];
            const drawFrame = {
                "TechText.useEffect.drawFrame": (s, accent)=>{
                    const glyph = glyphs[frame.index];
                    if (!glyph || frame.alpha < 0.01) return;
                    const a = frame.alpha;
                    const x1 = crisp(frame.x1);
                    const y1 = crisp(frame.y1);
                    const x2 = crisp(frame.x2);
                    const y2 = crisp(frame.y2);
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    ctx.fillStyle = accent;
                    ctx.strokeStyle = accent;
                    ctx.lineWidth = 1;
                    const moved = Math.hypot(glyph.offset.x, glyph.offset.y);
                    if (moved > 1) {
                        const hx = (glyph.box.x1 + glyph.box.x2) / 2;
                        const hy = (glyph.box.y1 + glyph.box.y2) / 2;
                        ctx.beginPath();
                        ctx.moveTo(hx, hy);
                        ctx.lineTo(hx + glyph.offset.x, hy + glyph.offset.y);
                        ctx.setLineDash([
                            3,
                            4
                        ]);
                        ctx.globalAlpha = 0.45 * a;
                        ctx.stroke();
                        ctx.setLineDash([]);
                        ctx.beginPath();
                        ctx.rect(Math.round(hx) - 2, Math.round(hy) - 2, 4, 4);
                        ctx.globalAlpha = 0.7 * a;
                        ctx.fill();
                    }
                    ctx.beginPath();
                    ctx.rect(x1, y1, x2 - x1, y2 - y1);
                    ctx.globalAlpha = 0.5 * a;
                    ctx.stroke();
                    ctx.beginPath();
                    for (const [cx, cy] of [
                        [
                            x1,
                            y1
                        ],
                        [
                            x2,
                            y1
                        ],
                        [
                            x2,
                            y2
                        ],
                        [
                            x1,
                            y2
                        ]
                    ]){
                        ctx.rect(Math.round(cx) - 2, Math.round(cy) - 2, 5, 5);
                    }
                    ctx.globalAlpha = 0.95 * a;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                    if (s.specks > 0) drawSpecks(s, a, accent);
                    if (!s.labels) return;
                    ctx.font = LABEL_FONT;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'bottom';
                    ctx.fillStyle = accent;
                    ctx.globalAlpha = 0.62 * a;
                    const label = moved > 1 ? `${signed(Math.round(glyph.offset.x))}, ${signed(Math.round(-glyph.offset.y))}` : `${glyph.char}  ${Math.round(glyph.box.x2 - glyph.box.x1)} × ${Math.round(glyph.box.y2 - glyph.box.y1)}`;
                    ctx.fillText(label, Math.round(frame.x1), Math.round(frame.y1) - 7);
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawFrame"];
            const drawLines = {
                "TechText.useEffect.drawLines": (s, view, accent, alpha, growth)=>{
                    const pad = Math.max(12, view.size * 0.12);
                    const x1 = Math.round(view.left - pad);
                    const x2 = Math.round(view.right + pad);
                    const room = width - x2 > x1;
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    ctx.strokeStyle = accent;
                    ctx.fillStyle = accent;
                    ctx.lineWidth = 1;
                    ctx.font = LABEL_FONT;
                    ctx.textBaseline = 'middle';
                    ctx.textAlign = room ? 'left' : 'right';
                    view.lines.forEach({
                        "TechText.useEffect.drawLines": (line, k)=>{
                            const grow = growth(k);
                            if (grow <= 0.001) return;
                            const y = crisp(line.y);
                            const end = x1 + (x2 - x1) * grow;
                            ctx.globalAlpha = alpha * 0.4;
                            ctx.beginPath();
                            ctx.moveTo(x1, y);
                            ctx.lineTo(end, y);
                            ctx.stroke();
                            ctx.globalAlpha = alpha * 0.9;
                            ctx.fillRect(x1 - 1, Math.round(line.y) - 1, 3, 3);
                            ctx.fillRect(Math.round(end) - 1, Math.round(line.y) - 1, 3, 3);
                            if (s.labels) {
                                ctx.globalAlpha = alpha * 0.62 * smoothstep(0.7, 1, grow);
                                ctx.fillText(line.label, room ? x2 + 8 : x1 - 8, Math.round(line.y));
                            }
                        }
                    }["TechText.useEffect.drawLines"]);
                    ctx.textAlign = 'left';
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawLines"];
            const ensureCells = {
                "TechText.useEffect.ensureCells": (glyph, view)=>{
                    if (glyph.cells) return glyph.cells;
                    const art = glyph.fill;
                    const size = Math.max(3, Math.round(view.size / 26));
                    const w = art.image.width;
                    const h = art.image.height;
                    const source = art.image.getContext('2d');
                    const cells = [];
                    glyph.cells = cells;
                    glyph.assembled = 0;
                    if (!source || w < 2 || h < 2) return cells;
                    const data = source.getImageData(0, 0, w, h).data;
                    const gx = Math.floor(art.left / size) * size;
                    const gy = Math.floor(art.top / size) * size;
                    const cols = Math.ceil((art.left + w / dpr - gx) / size) + 1;
                    const rows = Math.ceil((art.top + h / dpr - gy) / size) + 1;
                    const hit = new Uint8Array(cols * rows);
                    for(let py = 0; py < h; py++){
                        for(let px = 0; px < w; px++){
                            if (data[(py * w + px) * 4 + 3] < 24) continue;
                            const cx = Math.floor((art.left + px / dpr - gx) / size);
                            const cy = Math.floor((art.top + py / dpr - gy) / size);
                            hit[cy * cols + cx] = 1;
                        }
                    }
                    const center = (glyph.box.x1 + glyph.box.x2) / 2;
                    const along = clamp01((center - view.left) / Math.max(1, view.right - view.left));
                    for(let k = 0; k < hit.length; k++){
                        if (!hit[k]) continue;
                        const angle = noise(glyph.index, k, 1) * Math.PI * 2;
                        const distance = view.size * (0.25 + 0.6 * noise(glyph.index, k, 2));
                        const start = 0.03 + 0.36 * along + 0.12 * noise(glyph.index, k, 3);
                        const land = start + 0.3 + 0.14 * noise(glyph.index, k, 4);
                        cells.push({
                            x: gx + k % cols * size,
                            y: gy + Math.floor(k / cols) * size,
                            size,
                            dx: Math.cos(angle) * distance,
                            dy: Math.sin(angle) * distance * 0.7,
                            start,
                            land
                        });
                        glyph.assembled = Math.max(glyph.assembled, land);
                    }
                    return cells;
                }
            }["TechText.useEffect.ensureCells"];
            const cellRect = {
                "TechText.useEffect.cellRect": (x, y, size)=>{
                    const left = Math.round(x * dpr);
                    const top = Math.round(y * dpr);
                    return [
                        left,
                        top,
                        Math.round((x + size) * dpr) - left,
                        Math.round((y + size) * dpr) - top
                    ];
                }
            }["TechText.useEffect.cellRect"];
            const drawAssembling = {
                "TechText.useEffect.drawAssembling": (glyph, progress, accent)=>{
                    const cells = glyph.cells || [];
                    ctx.save();
                    ctx.beginPath();
                    let landed = 0;
                    for (const cell of cells){
                        if (progress < cell.land) continue;
                        const [x, y, w, h] = cellRect(cell.x, cell.y, cell.size);
                        ctx.rect(x, y, w, h);
                        landed++;
                    }
                    if (landed) {
                        ctx.clip();
                        blit(ctx, glyph.fill, 0, 0, 0, 0);
                    }
                    ctx.restore();
                    ctx.fillStyle = accent;
                    for (const cell of cells){
                        if (progress < cell.start || progress >= cell.land) continue;
                        const u = (progress - cell.start) / (cell.land - cell.start);
                        const eased = 1 - Math.pow(1 - u, 4);
                        const size = cell.size * (0.4 + 0.6 * eased);
                        const x = cell.x + (cell.size - size) / 2 + cell.dx * (1 - eased);
                        const y = cell.y + (cell.size - size) / 2 + cell.dy * (1 - eased);
                        const [left, top, w, h] = cellRect(x, y, size);
                        ctx.globalAlpha = Math.min(1, u * 4) * (0.55 + 0.45 * eased);
                        ctx.fillRect(left, top, Math.max(1, w), Math.max(1, h));
                    }
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawAssembling"];
            const drawFilling = {
                "TechText.useEffect.drawFilling": (glyph, lead, progress, view)=>{
                    const art = glyph.fill;
                    const left = Math.floor(art.left * dpr);
                    const top = Math.floor(art.top * dpr);
                    const w = art.image.width + 2;
                    const h = art.image.height + 2;
                    const fill = clamp01((progress - 0.24 - 0.28 * lead) / 0.48);
                    const rects = [];
                    for (const band of view.bands){
                        const amount = smoothstep(0.3 * band.order, 0.3 * band.order + 0.4, fill);
                        if (amount <= 0) continue;
                        const span = (band.y1 - band.y0) * amount;
                        const y0 = Math.round((band.up ? band.y1 - span : band.y0) * dpr);
                        const y1 = Math.round((band.up ? band.y1 : band.y0 + span) * dpr);
                        if (y1 > y0) rects.push([
                            y0,
                            y1 - y0
                        ]);
                    }
                    const outline = smoothstep(0.08 + 0.2 * lead, 0.22 + 0.2 * lead, progress);
                    if (outline > 0.001) {
                        ctx.save();
                        ctx.beginPath();
                        ctx.rect(left - 2, top - 2, w + 2, h + 2);
                        for (const [y, span] of rects)ctx.rect(left - 2, y, w + 2, span);
                        ctx.clip('evenodd');
                        ctx.globalAlpha = outline;
                        blit(ctx, glyph.dashes, 0, 0, 0, 0);
                        ctx.restore();
                    }
                    if (rects.length) {
                        ctx.save();
                        ctx.beginPath();
                        for (const [y, span] of rects)ctx.rect(left - 2, y, w + 2, span);
                        ctx.clip();
                        blit(ctx, glyph.fill, 0, 0, 0, 0);
                        ctx.restore();
                    }
                    ctx.globalAlpha = 1;
                }
            }["TechText.useEffect.drawFilling"];
            const kick = {
                "TechText.useEffect.kick": (index)=>{
                    const strength = (word ? word.size : 120) * 11;
                    kicks.push({
                        index,
                        at: pulse,
                        velocity: strength
                    });
                    for(let d = 1; d < glyphs.length; d++){
                        const velocity = strength * Math.pow(KICK_DECAY, d);
                        if (velocity < 30) break;
                        for (const j of [
                            index - d,
                            index + d
                        ]){
                            if (j >= 0 && j < glyphs.length) kicks.push({
                                index: j,
                                at: pulse + d * 0.055,
                                velocity
                            });
                        }
                    }
                    wakeRef.current();
                }
            }["TechText.useEffect.kick"];
            const tick = {
                "TechText.useEffect.tick": (now)=>{
                    raf = 0;
                    const s = settingsRef.current;
                    if (!s) return;
                    if (sizeDirty) {
                        sizeDirty = false;
                        width = Math.max(1, container.clientWidth);
                        height = Math.max(1, container.clientHeight);
                        dpr = Math.min(window.devicePixelRatio || 1, 2);
                        const pixelWidth = Math.round(width * dpr);
                        const pixelHeight = Math.round(height * dpr);
                        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
                        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
                    }
                    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
                    last = now;
                    const { ink, accent } = palette(s);
                    const view = ensureLayout(s, ink);
                    const damping = 2 * Math.sqrt(SPRING) * (1 - clamp01(s.bounce) * 0.96);
                    if (s.intro !== introKind) {
                        introKind = s.intro;
                        introClock = 0;
                    }
                    const introOn = introKind !== 'none' && !reducedMotion && glyphs.length > 0;
                    if (introOn && fontsReady) introClock += dt;
                    const progress = introOn ? clamp01((introClock - INTRO_DELAY) / Math.max(0.3, s.introDuration)) : 1;
                    introducing = introOn && progress < 1;
                    const sweeping = !introducing && s.sweep && !reducedMotion && !pointer.inside && dragging < 0;
                    if (sweeping) clock += dt * s.speed;
                    pulse += dt;
                    let targetX = pointer.x;
                    let targetY = pointer.y;
                    if (sweeping) {
                        targetX = view.left + (view.right - view.left) * (0.5 - 0.5 * Math.cos(clock * 0.45));
                        targetY = view.top + (view.bottom - view.top) * (0.45 + 0.1 * Math.sin(clock * 0.8));
                    }
                    const active = !introducing && (pointer.inside || sweeping || dragging >= 0);
                    if (active && !placed) {
                        lens.x = targetX;
                        lens.y = targetY;
                    }
                    if (active) {
                        const lag = pointer.inside ? 0.05 : 0.22;
                        lens.x = approach(lens.x, targetX, dt, lag);
                        lens.y = approach(lens.y, targetY, dt, lag);
                    }
                    placed = active;
                    presence = approach(presence, s.reveal === 'area' && active && dragging < 0 ? 1 : 0, dt, 0.16);
                    for(let k = kicks.length - 1; k >= 0; k--){
                        if (kicks[k].at > pulse) continue;
                        const glyph = glyphs[kicks[k].index];
                        if (glyph) glyph.velocity.y -= kicks[k].velocity;
                        kicks.splice(k, 1);
                    }
                    let moving = false;
                    glyphs.forEach({
                        "TechText.useEffect.tick": (glyph, i)=>{
                            if (i === dragging) {
                                glyph.offset.x = approach(glyph.offset.x, pointer.x - grab.x, dt, 0.03);
                                glyph.offset.y = approach(glyph.offset.y, pointer.y - grab.y, dt, 0.03);
                                glyph.velocity.x = 0;
                                glyph.velocity.y = 0;
                                moving = true;
                                return;
                            }
                            const { offset, velocity } = glyph;
                            if (Math.abs(offset.x) < 0.05 && Math.abs(offset.y) < 0.05 && Math.hypot(velocity.x, velocity.y) < 0.5) {
                                offset.x = 0;
                                offset.y = 0;
                                velocity.x = 0;
                                velocity.y = 0;
                                return;
                            }
                            velocity.x += (-SPRING * offset.x - damping * velocity.x) * dt;
                            velocity.y += (-SPRING * offset.y - damping * velocity.y) * dt;
                            offset.x += velocity.x * dt;
                            offset.y += velocity.y * dt;
                            moving = true;
                        }
                    }["TechText.useEffect.tick"]);
                    let typing = -1;
                    if (introducing && introKind === 'type') {
                        const step = 0.86 / glyphs.length;
                        const cursorAt = Math.min(glyphs.length - 1, Math.floor(progress / step));
                        typing = progress < 0.93 ? cursorAt : -1;
                        glyphs.forEach({
                            "TechText.useEffect.tick": (glyph, i)=>{
                                glyph.shown = i < cursorAt ? 1 : i === cursorAt ? smoothstep(0, step * 0.3, progress - i * step) : 0;
                            }
                        }["TechText.useEffect.tick"]);
                    } else {
                        glyphs.forEach({
                            "TechText.useEffect.tick": (glyph)=>{
                                glyph.shown = 1;
                            }
                        }["TechText.useEffect.tick"]);
                    }
                    const focus = introducing ? typing : dragging >= 0 ? dragging : active ? glyphAt(lens.x, lens.y) : -1;
                    if (focus >= 0 && s.selection) {
                        const glyph = glyphs[focus];
                        const bx1 = glyph.box.x1 + glyph.offset.x - 6;
                        const by1 = glyph.box.y1 + glyph.offset.y - 6;
                        const bx2 = glyph.box.x2 + glyph.offset.x + 6;
                        const by2 = glyph.box.y2 + glyph.offset.y + 6;
                        if (frame.index < 0 || frame.alpha < 0.02) {
                            frame.x1 = bx1;
                            frame.y1 = by1;
                            frame.x2 = bx2;
                            frame.y2 = by2;
                        }
                        const glide = focus === dragging ? 0.02 : 0.08;
                        frame.x1 = approach(frame.x1, bx1, dt, glide);
                        frame.y1 = approach(frame.y1, by1, dt, glide);
                        frame.x2 = approach(frame.x2, bx2, dt, glide);
                        frame.y2 = approach(frame.y2, by2, dt, glide);
                        frame.index = focus;
                    }
                    frame.alpha = approach(frame.alpha, focus >= 0 && s.selection ? 1 : 0, dt, 0.1);
                    glyphs.forEach({
                        "TechText.useEffect.tick": (glyph, i)=>{
                            const target = introducing ? introKind === 'type' && (i === typing || typing >= 0 && i > typing) ? 1 : 0 : s.reveal === 'letter' && i === focus && i !== dragging ? 1 : 0;
                            if (introducing && glyph.shown === 0) glyph.outline = target;
                            glyph.outline = approach(glyph.outline, target, dt, 0.09);
                            if (Math.abs(glyph.outline - target) > 0.002) moving = true;
                            else glyph.outline = target;
                        }
                    }["TechText.useEffect.tick"]);
                    guideAlpha = approach(guideAlpha, s.guides && !introducing && (focus >= 0 || presence > 0.4) ? 1 : 0, dt, 0.14);
                    const hovering = !introducing && focus >= 0 && pointer.inside;
                    const nextCursor = dragging >= 0 ? 'grabbing' : hovering && s.draggable ? 'grab' : hovering && s.clickKick ? 'pointer' : '';
                    if (nextCursor !== cursor) {
                        cursor = nextCursor;
                        container.style.cursor = nextCursor;
                    }
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                    ctx.globalCompositeOperation = 'source-over';
                    ctx.globalAlpha = 1;
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    for (const glyph of glyphs){
                        const moved = Math.hypot(glyph.offset.x, glyph.offset.y);
                        if (moved > 1) {
                            ctx.globalAlpha = Math.min(1, moved / 24) * 0.55;
                            blit(ctx, glyph.dashes, 0, 0, 0, 0);
                            ctx.globalAlpha = 1;
                        }
                    }
                    if (introducing && introKind === 'metrics') {
                        drawLines(s, view, accent, 1 - smoothstep(0.84, 1, progress), {
                            "TechText.useEffect.tick": (k)=>smoothstep(0.02 + 0.04 * k, 0.2 + 0.04 * k, progress)
                        }["TechText.useEffect.tick"]);
                    } else if (guideAlpha > 0.005) {
                        drawLines(s, view, accent, guideAlpha * 0.6, {
                            "TechText.useEffect.tick": ()=>1
                        }["TechText.useEffect.tick"]);
                    }
                    glyphs.forEach({
                        "TechText.useEffect.tick": (glyph, i)=>{
                            if (introducing && introKind === 'assemble') {
                                ensureCells(glyph, view);
                                if (progress < glyph.assembled) {
                                    drawAssembling(glyph, progress, accent);
                                    return;
                                }
                            }
                            if (introducing && introKind === 'metrics') {
                                const lead = glyphs.length > 1 ? i / (glyphs.length - 1) : 0;
                                if (progress < 0.72 + 0.28 * lead) {
                                    drawFilling(glyph, lead, progress, view);
                                    return;
                                }
                            }
                            if (glyph.shown < 0.001) return;
                            if (glyph.outline < 0.999) {
                                ctx.globalAlpha = (1 - glyph.outline) * glyph.shown;
                                blit(ctx, glyph.fill, glyph.offset.x, glyph.offset.y, 0, 0);
                            }
                            if (glyph.outline > 0.001) {
                                ctx.globalAlpha = glyph.outline * glyph.shown;
                                blit(ctx, glyph.dashes, glyph.offset.x, glyph.offset.y, 0, 0);
                            }
                            ctx.globalAlpha = 1;
                        }
                    }["TechText.useEffect.tick"]);
                    if (presence > 0.001) drawReveal(s);
                    drawFrame(s, accent);
                    const settling = moving || introducing || kicks.length > 0 || guideAlpha > 0.005 && guideAlpha < 0.995 || Math.abs(presence - (s.reveal === 'area' && active && dragging < 0 ? 1 : 0)) > 0.002 || frame.alpha > 0.01 && frame.alpha < 0.99;
                    if ((active || settling) && visible && alive) raf = requestAnimationFrame(tick);
                }
            }["TechText.useEffect.tick"];
            const wake = {
                "TechText.useEffect.wake": ()=>{
                    if (raf || !visible || !alive) return;
                    last = performance.now();
                    raf = requestAnimationFrame(tick);
                }
            }["TechText.useEffect.wake"];
            wakeRef.current = wake;
            const resize = {
                "TechText.useEffect.resize": ()=>{
                    sizeDirty = true;
                    wake();
                }
            }["TechText.useEffect.resize"];
            const locate = {
                "TechText.useEffect.locate": (e)=>{
                    const rect = container.getBoundingClientRect();
                    pointer.x = e.clientX - rect.left;
                    pointer.y = e.clientY - rect.top;
                }
            }["TechText.useEffect.locate"];
            const onMove = {
                "TechText.useEffect.onMove": (e)=>{
                    locate(e);
                    pointer.inside = true;
                    wake();
                }
            }["TechText.useEffect.onMove"];
            const onLeave = {
                "TechText.useEffect.onLeave": ()=>{
                    if (dragging >= 0) return;
                    pointer.inside = false;
                    wake();
                }
            }["TechText.useEffect.onLeave"];
            const onDown = {
                "TechText.useEffect.onDown": (e)=>{
                    locate(e);
                    pointer.inside = true;
                    const s = settingsRef.current;
                    const primary = e.pointerType !== 'mouse' || e.button === 0;
                    const index = introducing || !primary ? -1 : glyphAt(pointer.x, pointer.y);
                    press.x = pointer.x;
                    press.y = pointer.y;
                    press.time = performance.now();
                    press.index = index;
                    if (s?.draggable && index >= 0) {
                        dragging = index;
                        grab.x = pointer.x - glyphs[index].offset.x;
                        grab.y = pointer.y - glyphs[index].offset.y;
                        container.setPointerCapture?.(e.pointerId);
                    }
                    wake();
                }
            }["TechText.useEffect.onDown"];
            const onUp = {
                "TechText.useEffect.onUp": (e)=>{
                    if (dragging >= 0) {
                        dragging = -1;
                        container.releasePointerCapture?.(e.pointerId);
                        const rect = container.getBoundingClientRect();
                        pointer.inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
                    }
                    if (e.type === 'pointerup' && press.index >= 0 && settingsRef.current?.clickKick && !reducedMotion && performance.now() - press.time < 450) {
                        const rect = container.getBoundingClientRect();
                        if (Math.hypot(e.clientX - rect.left - press.x, e.clientY - rect.top - press.y) < 6) kick(press.index);
                    }
                    press.index = -1;
                    wake();
                }
            }["TechText.useEffect.onUp"];
            container.addEventListener('pointermove', onMove, {
                passive: true
            });
            container.addEventListener('pointerenter', onMove, {
                passive: true
            });
            container.addEventListener('pointerdown', onDown, {
                passive: true
            });
            container.addEventListener('pointerup', onUp, {
                passive: true
            });
            container.addEventListener('pointercancel', onUp, {
                passive: true
            });
            container.addEventListener('pointerleave', onLeave, {
                passive: true
            });
            canvas.addEventListener('contextrestored', invalidateLayout);
            const resizeObserver = new ResizeObserver(resize);
            resizeObserver.observe(container);
            window.addEventListener('resize', resize, {
                passive: true
            });
            const intersectionObserver = new IntersectionObserver({
                "TechText.useEffect": ([entry])=>{
                    visible = entry.isIntersecting;
                    wake();
                }
            }["TechText.useEffect"]);
            intersectionObserver.observe(container);
            const themeObserver = new MutationObserver(wake);
            for (const node of [
                document.documentElement,
                document.body
            ]){
                if (node) themeObserver.observe(node, {
                    attributes: true,
                    attributeFilter: [
                        'class',
                        'style',
                        'data-theme'
                    ]
                });
            }
            const schemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
            schemeQuery?.addEventListener?.('change', wake);
            if (document.fonts) document.fonts.ready.then(fontsLoaded, fontsLoaded);
            resize();
            return ({
                "TechText.useEffect": ()=>{
                    alive = false;
                    cancelAnimationFrame(raf);
                    wakeRef.current = ({
                        "TechText.useEffect": ()=>{}
                    })["TechText.useEffect"];
                    resizeObserver.disconnect();
                    window.removeEventListener('resize', resize);
                    intersectionObserver.disconnect();
                    themeObserver.disconnect();
                    schemeQuery?.removeEventListener?.('change', wake);
                    container.style.cursor = '';
                    container.removeEventListener('pointermove', onMove);
                    container.removeEventListener('pointerenter', onMove);
                    container.removeEventListener('pointerdown', onDown);
                    container.removeEventListener('pointerup', onUp);
                    container.removeEventListener('pointercancel', onUp);
                    container.removeEventListener('pointerleave', onLeave);
                    canvas.removeEventListener('contextrestored', invalidateLayout);
                }
            })["TechText.useEffect"];
        }
    }["TechText.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `tech-text ${className}`.trim(),
        style: style,
        role: "img",
        "aria-label": text,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
            ref: canvasRef,
            className: "tech-text-canvas"
        }, void 0, false, {
            fileName: "[project]/app/TechText.jsx",
            lineNumber: 1000,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/TechText.jsx",
        lineNumber: 999,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(TechText, "Ep00csZf09c4fru7TfglWzUNPxg=");
_c = TechText;
const __TURBOPACK__default__export__ = TechText;
var _c;
__turbopack_context__.k.register(_c, "TechText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/assetUrl.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assetUrl",
    ()=>assetUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
function assetUrl(path) {
    if (!path) return '';
    if (/^(data:|https?:|blob:)/i.test(path)) return path;
    const base = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || '';
    return base + (path.startsWith('/') ? path : '/' + path);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Ambience$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/Ambience.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/Footer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/LanguageProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assetUrl$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/assetUrl.ts [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
const Stage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/app/Stage.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/app/Stage.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = Stage;
function Home() {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [sceneReady, setSceneReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showHeroText, setShowHeroText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const tapStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const c = t.home;
    function onScenePointerDown(event) {
        if (event.target.closest('button, a')) return;
        tapStart.current = {
            x: event.clientX,
            y: event.clientY,
            at: performance.now()
        };
    }
    function onScenePointerMove(event) {
        const start = tapStart.current;
        if (!start) return;
        // Once the press turns into a drag (rotating/moving the robot), get the
        // hero copy out of the way and don't treat the release as a tap.
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6) {
            tapStart.current = null;
            setShowHeroText(false);
        }
    }
    function onScenePointerCancel() {
        tapStart.current = null;
    }
    function onScenePointerUp(event) {
        const start = tapStart.current;
        tapStart.current = null;
        if (!start) return;
        if (performance.now() - start.at < 350 && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 12) {
            setShowHeroText((visible)=>!visible);
        }
    }
    const gallery = c.galleryPhotos.map((src, index)=>({
            src,
            alt: c.gallery[index] || ''
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "home",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scene-loader",
                "data-ready": sceneReady,
                role: "status",
                "aria-label": "Loading",
                "aria-hidden": sceneReady,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "loader-orbit"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 55,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 54,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "robot-scene touch-manipulation",
                id: "robot",
                onPointerDown: onScenePointerDown,
                onPointerMove: onScenePointerMove,
                onPointerCancel: onScenePointerCancel,
                onPointerUp: onScenePointerUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Stage, {
                        locked: false,
                        clockOpen: false,
                        onCloseClock: ()=>{},
                        onReady: sceneReady ? undefined : ()=>setSceneReady(true)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 66,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Ambience$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Ambience"], {
                        active: sceneReady
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 72,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero-copy",
                        "data-hidden": !showHeroText,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-kicker",
                                children: c.kicker
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 74,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "hero-title",
                                children: c.statement
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 75,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 73,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "scene-nav",
                        onClick: ()=>document.getElementById('acasa')?.scrollIntoView({
                                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
                            }),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                stroke: "currentColor",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M8 1v13m-5-5 5 5 5-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 83,
                                    columnNumber: 11
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 82,
                                columnNumber: 9
                            }, this),
                            c.scroll
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 77,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 58,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "home-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "home-intro",
                        id: "acasa",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "home-index",
                                children: "01 / cybercraft"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 91,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "home-intro-grid",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: c.statement
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 93,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: c.intro
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 94,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 92,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "home-facts",
                                children: c.facts.map(([value, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: value
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 99,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 100,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 96,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 90,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "home-featured",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "home-section-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "home-index",
                                        children: c.featuredKicker
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 108,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: c.featuredTitle
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 109,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: c.featuredLead
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 110,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 107,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "home-photo-grid",
                                children: gallery.map((photo, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assetUrl$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assetUrl"])(photo.src),
                                                alt: photo.alt,
                                                fill: true,
                                                sizes: "(max-width: 800px) 90vw, 50vw",
                                                unoptimized: true
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 115,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                                children: c.gallery[index]
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 116,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, photo.src, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 112,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "home-links",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/projects",
                                        children: [
                                            c.featuredCta,
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 121,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/team",
                                        children: [
                                            c.teamCta,
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 120,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 106,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "home-band",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: c.teamKicker
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 128,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: c.teamTitle
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 129,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/team",
                                        children: [
                                            c.teamCta,
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 130,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 127,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: c.contactKicker
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 133,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: c.contactTitle
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 134,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/contact",
                                        children: [
                                            c.contactCta,
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 132,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 126,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 89,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 139,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 53,
        columnNumber: 10
    }, this);
}
_s(Home, "08+Vg/Ks65xqTfJZnUXDTeQj/Rg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c1 = Home;
var _c, _c1;
__turbopack_context__.k.register(_c, "Stage");
__turbopack_context__.k.register(_c1, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=app_08098z0psnjnh._.js.map