(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/app/LanguageProvider.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/i18n.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const LANG_KEY = 'cybercraft_lang';
const defaultContent = {
    settings: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultSettings"]
    },
    ro: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["copy"].ro,
    en: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["copy"].en
};
function isPlain(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function deepMerge(base, override) {
    if (!isPlain(base) || !isPlain(override)) {
        return override === undefined ? base : override;
    }
    const out = {
        ...base
    };
    for (const [key, value] of Object.entries(override)){
        out[key] = key in out ? deepMerge(out[key], value) : value;
    }
    return out;
}
function mergeContent(override) {
    const merged = deepMerge(defaultContent, override);
    // Older admin exports stored a password hash inside content.json; keep it
    // out of the published content now that auth lives in the local tool.
    const settings = {
        ...merged.settings
    };
    delete settings.adminHash;
    merged.settings = settings;
    return merged;
}
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    lang: 'ro',
    setLang: ()=>{},
    t: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["copy"].ro,
    settings: defaultContent.settings,
    content: defaultContent,
    saveContent: ()=>{},
    resetContent: ()=>{},
    importContent: ()=>null,
    exportContent: ()=>'{}'
});
function LanguageProvider({ children }) {
    _s();
    const [lang, setLangState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ro');
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultContent);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            let cancelled = false;
            try {
                const saved = window.localStorage.getItem(LANG_KEY);
                if (saved === 'ro' || saved === 'en') setLangState(saved);
            } catch  {}
            // public/content.json is the source of truth edited by the local admin
            // tool (tools/admin.py) and published together with the site.
            const base = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || '';
            fetch(base + '/content.json', {
                cache: 'no-store'
            }).then({
                "LanguageProvider.useEffect": (res)=>res.ok ? res.json() : null
            }["LanguageProvider.useEffect"]).then({
                "LanguageProvider.useEffect": (data)=>{
                    if (!cancelled && isPlain(data)) {
                        setContent(mergeContent(data));
                    }
                }
            }["LanguageProvider.useEffect"]).catch({
                "LanguageProvider.useEffect": ()=>{}
            }["LanguageProvider.useEffect"]);
            return ({
                "LanguageProvider.useEffect": ()=>{
                    cancelled = true;
                }
            })["LanguageProvider.useEffect"];
        }
    }["LanguageProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            document.documentElement.lang = lang;
            try {
                window.localStorage.setItem(LANG_KEY, lang);
            } catch  {}
        }
    }["LanguageProvider.useEffect"], [
        lang
    ]);
    const setLang = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[setLang]": (next)=>setLangState(next)
    }["LanguageProvider.useCallback[setLang]"], []);
    const saveContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[saveContent]": (next)=>{
            setContent(mergeContent(next));
        }
    }["LanguageProvider.useCallback[saveContent]"], []);
    const resetContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[resetContent]": ()=>{
            setContent(mergeContent({}));
        }
    }["LanguageProvider.useCallback[resetContent]"], []);
    const importContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[importContent]": (raw)=>{
            try {
                const parsed = JSON.parse(raw);
                if (!isPlain(parsed) || !isPlain(parsed.ro) && !isPlain(parsed.en)) return null;
                const merged = mergeContent(parsed);
                setContent(merged);
                return merged;
            } catch  {
                return null;
            }
        }
    }["LanguageProvider.useCallback[importContent]"], []);
    const exportContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[exportContent]": ()=>JSON.stringify(content, null, 2)
    }["LanguageProvider.useCallback[exportContent]"], [
        content
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LanguageProvider.useMemo[value]": ()=>({
                lang,
                setLang,
                t: content[lang],
                settings: content.settings,
                content,
                saveContent,
                resetContent,
                importContent,
                exportContent
            })
    }["LanguageProvider.useMemo[value]"], [
        lang,
        setLang,
        content,
        saveContent,
        resetContent,
        importContent,
        exportContent
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/LanguageProvider.tsx",
        lineNumber: 140,
        columnNumber: 10
    }, this);
}
_s(LanguageProvider, "3R6jG9puP9t9lTdvUSsxCfliLfk=");
_c = LanguageProvider;
function useLanguage() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
}
_s1(useLanguage, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/SiteHeader.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$navbar$2f$wrappers$2f$NavBar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/navbar/wrappers/NavBar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/LanguageProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function SiteHeader() {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const items = [
        {
            label: t.nav.home,
            href: '/'
        },
        {
            label: t.nav.team,
            href: '/team'
        },
        {
            label: t.nav.projects,
            href: '/projects'
        },
        {
            label: t.nav.contact,
            href: '/contact'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "explore-nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$navbar$2f$wrappers$2f$NavBar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            items: items,
            active: pathname,
            routing: "off",
            theme: undefined,
            onNavigate: undefined,
            magnetic: true,
            sticky: false,
            onEvent: ({ href })=>router.push(href)
        }, void 0, false, {
            fileName: "[project]/app/SiteHeader.tsx",
            lineNumber: 20,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/SiteHeader.tsx",
        lineNumber: 19,
        columnNumber: 10
    }, this);
}
_s(SiteHeader, "fIgIgzyOoYcSkJN/PKe+y5qDIbc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = SiteHeader;
var _c;
__turbopack_context__.k.register(_c, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/i18n.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "copy",
    ()=>copy,
    "defaultSettings",
    ()=>defaultSettings
]);
const defaultSettings = {
    copyright: '© 2026 Cybercraft',
    program: 'FTC · FIRST Tech Challenge',
    school: 'Colegiul Tehnic „Edmond Nicolau” Focșani'
};
const copy = {
    ro: {
        nav: {
            home: 'Acasă',
            team: 'Echipă',
            projects: 'Proiecte',
            contact: 'Contact',
            menu: 'Meniu'
        },
        footer: {
            kit: 'kit de brand',
            sponsorship: 'sponsorizare',
            legal: 'legal',
            switch: 'english',
            switchLabel: 'Schimbă limba în engleză',
            copyright: '© 2026 Cybercraft'
        },
        home: {
            kicker: 'FTC · Focșani · Colegiul Tehnic „Edmond Nicolau”',
            statement: 'Construim roboți, nu doar proiecte.',
            intro: 'Suntem o echipă de robotică formată din elevi pasionați de mecanică, programare și inginerie. De la prima schiță până la ultima probă pe teren, fiecare piesă și fiecare linie de cod poartă amprenta echipei.',
            scroll: 'Derulează',
            facts: [
                [
                    '2026',
                    'Anul înființării'
                ],
                [
                    '4',
                    'Departamente'
                ],
                [
                    'Focșani',
                    'Atelierul nostru'
                ]
            ],
            featuredKicker: '01 / În atelier',
            featuredTitle: 'Ce ieșe din mâinile noastre',
            featuredLead: 'Prototipuri, roboți de competiție și experimente de programare. Fiecare imagine e din munca de zi cu zi.',
            featuredCta: 'Vezi toate proiectele',
            gallery: [
                'Robotul 38550 la apus',
                'Starter Bot pe bancul de lucru',
                'Urmărirea traiectoriei'
            ],
            teamKicker: '02 / Oamenii',
            teamTitle: 'Patru direcții, o singură echipă',
            teamLead: 'Mecanică, software, pilotaj și marketing. Fiecare rol contează când robotul intră pe teren.',
            teamCta: 'Cunoaște echipa',
            galleryPhotos: [
                '/scene-0.webp',
                '/starter-bot.webp',
                '/path-tracking.webp'
            ],
            contactKicker: '03 / Contact',
            contactTitle: 'Vrei să construiești cu noi?',
            contactLead: 'Scrie-ne pe rețelele sociale sau vino la un atelier deschis.',
            contactCta: 'Intră în legătură'
        },
        team: {
            kicker: 'Echipa',
            title: 'Oamenii din spatele robotului',
            lead: 'Nu construim roboți de unul singur. Fiecare departament aduce o piesă esențială, de la primul șurub până la ultimul post pe social media.',
            chooseDepartment: 'Apasă un card pentru a-l întoarce și a vedea membrii.',
            prevDepartment: 'Departamentul anterior',
            nextDepartment: 'Departamentul următor',
            noMembers: 'Membrii acestui departament vor fi afișați aici curând.',
            departments: [
                {
                    id: 'mecanica',
                    name: 'Mecanică',
                    description: 'Proiectăm mecanisme, prelucrăm piese și le montăm pe un șasiu care ține piept loviturilor de pe teren.',
                    photo: '/scene-0.webp',
                    members: [
                        {
                            name: 'Andrei Popescu',
                            role: 'Căpitan mecanică',
                            photo: ''
                        },
                        {
                            name: 'Maria Ionescu',
                            role: 'Proiectare CAD',
                            photo: ''
                        },
                        {
                            name: 'Vlad Dumitrescu',
                            role: 'Asamblare & mentenanță',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'software',
                    name: 'Software',
                    description: 'Transformăm datele senzorilor în mișcări precise și construim interfețe de control în care piloții au încredere.',
                    photo: '/path-tracking.webp',
                    members: [
                        {
                            name: 'Ștefan Radu',
                            role: 'Lead software',
                            photo: ''
                        },
                        {
                            name: 'Ana-Maria Pavel',
                            role: 'Autonomie & senzori',
                            photo: ''
                        },
                        {
                            name: 'Luca Enache',
                            role: 'Controler & telemetrie',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'pilotaj',
                    name: 'Echipa de pilotaj',
                    description: 'Antrenăm rundele, notăm ce funcționează și aducem în atelier observațiile care fac diferența în meci.',
                    photo: '/starter-bot.webp',
                    members: [
                        {
                            name: 'Ioana Stan',
                            role: 'Pilot 1',
                            photo: ''
                        },
                        {
                            name: 'Matei Dobre',
                            role: 'Pilot 2',
                            photo: ''
                        },
                        {
                            name: 'Rareș Ilie',
                            role: 'Antrenor runde',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'marketing',
                    name: 'Marketing',
                    description: 'Documentăm munca echipei, gestionăm rețelele sociale și pregătim materialele pentru competiții și parteneri.',
                    photo: '/scene-3.webp',
                    members: [
                        {
                            name: 'Bianca Ene',
                            role: 'Social media',
                            photo: ''
                        },
                        {
                            name: 'Tudor Marinescu',
                            role: 'Foto & video',
                            photo: ''
                        },
                        {
                            name: 'Elena Vasile',
                            role: 'Comunicare & parteneri',
                            photo: ''
                        }
                    ]
                }
            ],
            galleryTitle: 'Din atelier',
            galleryLead: 'Câteva cadre din sesiunile de lucru și din seria de randări a robotului.',
            galleryCta: 'Vezi proiectele',
            galleryPhotos: [
                '/scene-2.webp',
                '/starter-bot.webp',
                '/scene-1.webp'
            ]
        },
        projects: {
            kicker: 'Proiecte',
            title: 'Lucrurile pe care le-am construit',
            lead: 'Trei direcții diferite, aceeași abordare: testăm, ajustăm și învățăm din fiecare rundă.',
            photo: 'Foto',
            description: 'Descriere',
            link: 'Link',
            video: 'Video',
            watchVideo: 'Vezi pe YouTube',
            explore: 'Documentație',
            source: 'Cod sursă',
            prev: 'Proiectul precedent',
            next: 'Proiectul următor',
            index: 'Toate proiectele',
            items: [
                {
                    title: '38550',
                    tag: 'Robot de competiție',
                    year: '2026',
                    description: 'Robotul principal al echipei: șasiu modular, braț de ridicare și sistem de intake proiectat pentru rapiditate și precizie pe teren.',
                    photo: '/scene-0.webp',
                    photoAlt: 'Robotul 38550 în lumina apusului',
                    videoPoster: '/scene-3.webp',
                    videoAlt: 'Robotul 38550 sub cerul înstelat',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://ftc-docs.firstinspires.org/en/latest/',
                    sourceUrl: 'https://github.com/FIRST-Tech-Challenge/FtcRobotController'
                },
                {
                    title: 'Starter Bot',
                    tag: 'Primul prototip',
                    year: '2026',
                    description: 'Prima construcție pentru noii membri: montajul motoarelor, maparea comenzilor și o primă ieșire pe teren cu SDK-ul FTC.',
                    photo: '/starter-bot.webp',
                    photoAlt: 'Starter Bot pe bancul de lucru',
                    videoPoster: '/scene-1.webp',
                    videoAlt: 'Robotul principal în lumină de zi',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://ftc-docs.firstinspires.org/en/latest/',
                    sourceUrl: 'https://github.com/FIRST-Tech-Challenge/FtcRobotController'
                },
                {
                    title: 'Path Tracking',
                    tag: 'Experiment de navigare',
                    year: '2026',
                    description: 'Cât de precis poate urma un robot o curbă? Folosim Road Runner pentru a calcula traseul și măsurăm abaterea roților la fiecare probă.',
                    photo: '/path-tracking.webp',
                    photoAlt: 'Robot care urmărește o traiectorie portocalie',
                    videoPoster: '/scene-2.webp',
                    videoAlt: 'Robotul echipei în condiții de lumină caldă',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://rr.brott.dev/docs/v1-0/installation/',
                    sourceUrl: 'https://github.com/acmerobotics/road-runner-quickstart'
                }
            ]
        },
        contact: {
            kicker: 'Contact',
            title: 'Hai să vorbim',
            lead: 'Vrei să te alături echipei, să propui un parteneriat sau doar să ne saluți? Ne găsești pe rețelele noastre.',
            profilesTitle: 'Rețele sociale',
            note: 'Răspundem cât de repede putem, de obicei în câteva zile.',
            cta: 'Sponsorizare',
            photo: '/contact-envelope.webp',
            socials: [
                {
                    name: 'Instagram',
                    handle: '@nicolau.cybercraft',
                    url: 'https://www.instagram.com/nicolau.cybercraft'
                },
                {
                    name: 'YouTube',
                    handle: '@Nicolaucybercraft',
                    url: 'https://www.youtube.com/@Nicolaucybercraft'
                },
                {
                    name: 'Facebook',
                    handle: 'CyberCraftCTEN',
                    url: 'https://www.facebook.com/people/CyberCraftCTEN/61594630380644/'
                },
                {
                    name: 'TikTok',
                    handle: '@nicolau.cybercraft',
                    url: 'https://www.tiktok.com/@nicolau.cybercraft'
                }
            ]
        },
        kit: {
            title: 'kit de brand',
            lead: 'Limajul vizual al Cybercraft — semnul, culorile, tipografia și regulile care țin totul la un loc.',
            markTitle: 'Semnul & numele',
            markBody: 'Numele „CYBERCRAFT” este scris cu OpenCode Complete, greutate subțire și spațiere liberă. În footer apare ca litere tehnice conturate, iar în spații mici folosim forma „cybercraft”.',
            markNote: 'Lasă în jurul semnului o margine liberă de cel puțin jumătate din înălțimea lui. Păstrează-l pe fundaluri închise și nu-l deforma.',
            colorsTitle: 'Paletă',
            typographyTitle: 'Tipografie',
            display: 'Titluri',
            displayBody: 'OpenCode Complete pentru titlurile mari și pentru semnul din footer. Litere micuțe, spațiere strânsă și scară generoasă.',
            body: 'Text',
            bodyBody: 'Space Grotesk Variable pentru paragrafe, etichete și navigare. Forme geometrice clare, ușor de citit pe fundalul cu puncte.',
            voiceTitle: 'Ton & utilizare',
            voiceBody: 'Scriem simplu, direct și fără ornamente. Lăsăm roboții și munca din atelier să vorbească primele, iar fundalul cu puncte rămâne același pe toate paginile.',
            palette: [
                [
                    'negru nopții',
                    '#070a10',
                    'Fundal cu puncte'
                ],
                [
                    'albastru semnal',
                    '#a7ceff',
                    'Accent principal'
                ],
                [
                    'oțel',
                    '#8c99ad',
                    'Semnul din footer'
                ],
                [
                    'gheață',
                    '#d8dfea',
                    'Text și linkuri'
                ],
                [
                    'închis',
                    '#7d8a9e',
                    'Note și subtitluri'
                ],
                [
                    'scânteie',
                    '#00f0ff',
                    'Efecte de lumină'
                ]
            ]
        },
        sponsorship: {
            title: 'sponsorizare',
            lead: 'Ajută o echipă de elevi să transforme schițele în mașini care merg. Fiecare parteneriat înseamnă piese, unelte și loc să învețe.',
            whyTitle: 'De ce să ne susții',
            why: [
                [
                    '01 / practică',
                    'Inginerie reală',
                    'Membrii proiectează, prelucrează, montează și programează roboți de la primul prototip până pe terenul de antrenament.'
                ],
                [
                    '02 / comunitate',
                    'Ateliere deschise',
                    'Organizăm sesiuni în care elevii noi pot lua o unealtă în mână și pot scrie primul lor program de control.'
                ],
                [
                    '03 / vizibilitate',
                    'Poveste comună',
                    'Partenerii apar alături de proiectele noastre pe site și pe canalele noastre de Instagram, YouTube, Facebook și TikTok.'
                ]
            ],
            tiersTitle: 'Niveluri de parteneriat',
            tiers: [
                [
                    'platinum',
                    'Partener principal, prezent pe site, pe bannerele de la competiții și în materialele noastre video.'
                ],
                [
                    'gold',
                    'Susținător de bază, cu logo alături de proiecte și invitații la demonstrații și ateliere.'
                ],
                [
                    'piese & mentorat',
                    'Motoare, electronică, prelucrare, licențe software, spațiu de lucru sau mentori — orice contribuție mișcă un robot înainte.'
                ]
            ],
            ctaTitle: 'Să discutăm',
            ctaBody: 'Sprijin financiar, componente, servicii sau mentorat — suntem deschiși la orice formă de colaborare. Scrie-ne pe rețelele sociale și stabilim o discuție.',
            cta: 'Contact'
        },
        legal: {
            title: 'legal',
            lead: 'Termeni, confidențialitate și informații despre conținutul site-ului Cybercraft. Actualizat: 2026.',
            aboutTitle: 'Despre acest site',
            aboutP1: 'Acest site prezintă echipa Cybercraft: membrii, proiectele din atelier, atelierele deschise și partenerii noștri. Conținutul poate fi actualizat pe măsură ce apar noi construcții.',
            aboutP2: 'Linkurile către documentație, repozitorii sau rețele sociale sunt oferite pentru comoditate; conținutul și politicile lor aparțin proprietarilor respectivi.',
            privacyTitle: 'Confidențialitate',
            privacyP1: 'Nu avem conturi de utilizator, reclame sau analitice pe acest site și nu colectăm date personale prin formulare web.',
            privacyP2: 'Dacă ne scrii pe Instagram, Facebook sau altă rețea, mesajul tău este gestionat de platforma respectivă și de echipă doar pentru a-ți răspunde.',
            cookiesTitle: 'Cookie-uri & stocare locală',
            cookiesBody: 'Site-ul nu folosește cookie-uri de urmărire. Browserul poate memora limba aleasă și fișierele statice pentru încărcare mai rapidă; poți șterge aceste date oricând din setări.',
            assetsTitle: 'Conținut & imagine',
            assetsP1: 'Textul, fotografiile, grafica și semnul Cybercraft aparțin echipei sau partenerilor creditați. Poți face legături către paginile noastre și ne poți menționa corect; pentru refolosirea logo-ului sau a imaginilor cu roboți, te rugăm să ne întrebi.',
            assetsP2: 'Ghidul de culori, tipografie și utilizare se află în',
            cta: 'Contactează echipa'
        },
        common: {
            backHome: 'Înapoi acasă',
            more: 'Mai multe'
        }
    },
    en: {
        nav: {
            home: 'Home',
            team: 'Team',
            projects: 'Projects',
            contact: 'Contact',
            menu: 'Menu'
        },
        footer: {
            kit: 'brand kit',
            sponsorship: 'sponsorship',
            legal: 'legal',
            switch: 'română',
            switchLabel: 'Schimbă limba în română',
            copyright: '© 2026 Cybercraft'
        },
        home: {
            kicker: 'FTC · Focșani · „Edmond Nicolau” Technical College',
            statement: 'We build robots, not just projects.',
            intro: 'We are a student robotics team driven by mechanics, code and engineering. From the first sketch to the last run on the field, every part and every line of code carries the team’s mark.',
            scroll: 'Scroll',
            facts: [
                [
                    '2026',
                    'Founded'
                ],
                [
                    '4',
                    'Departments'
                ],
                [
                    'Focșani',
                    'Our workshop'
                ]
            ],
            featuredKicker: '01 / In the workshop',
            featuredTitle: 'What our hands make',
            featuredLead: 'Prototypes, competition robots and software experiments. Every frame comes from the work we do every week.',
            featuredCta: 'See all projects',
            gallery: [
                'Robot 38550 at sunset',
                'Starter Bot on the bench',
                'Path tracking run'
            ],
            teamKicker: '02 / The people',
            teamTitle: 'Four directions, one team',
            teamLead: 'Mechanical, software, drive team and marketing. Every role matters once the robot rolls onto the field.',
            teamCta: 'Meet the team',
            galleryPhotos: [
                '/scene-0.webp',
                '/starter-bot.webp',
                '/path-tracking.webp'
            ],
            contactKicker: '03 / Contact',
            contactTitle: 'Want to build with us?',
            contactLead: 'Message us on social media or stop by an open workshop.',
            contactCta: 'Get in touch'
        },
        team: {
            kicker: 'Team',
            title: 'The people behind the robot',
            lead: 'Nobody builds a robot alone. Every department brings an essential piece, from the first bolt to the last social post.',
            chooseDepartment: 'Tap a card to flip it and see its members.',
            prevDepartment: 'Previous department',
            nextDepartment: 'Next department',
            noMembers: 'Members of this department will appear here soon.',
            departments: [
                {
                    id: 'mecanica',
                    name: 'Mechanical',
                    description: 'We prototype mechanisms, machine parts and bolt them onto a chassis built to take a hit on the field.',
                    photo: '/scene-0.webp',
                    members: [
                        {
                            name: 'Andrei Popescu',
                            role: 'Mechanical captain',
                            photo: ''
                        },
                        {
                            name: 'Maria Ionescu',
                            role: 'CAD design',
                            photo: ''
                        },
                        {
                            name: 'Vlad Dumitrescu',
                            role: 'Assembly & maintenance',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'software',
                    name: 'Software',
                    description: 'We turn sensor readings into precise movement and build controls our drivers can trust.',
                    photo: '/path-tracking.webp',
                    members: [
                        {
                            name: 'Ștefan Radu',
                            role: 'Software lead',
                            photo: ''
                        },
                        {
                            name: 'Ana-Maria Pavel',
                            role: 'Autonomous & sensors',
                            photo: ''
                        },
                        {
                            name: 'Luca Enache',
                            role: 'Driver station & telemetry',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'pilotaj',
                    name: 'Drive team',
                    description: 'We practice runs, log what works and bring the most useful notes back to the workshop.',
                    photo: '/starter-bot.webp',
                    members: [
                        {
                            name: 'Ioana Stan',
                            role: 'Driver 1',
                            photo: ''
                        },
                        {
                            name: 'Matei Dobre',
                            role: 'Driver 2',
                            photo: ''
                        },
                        {
                            name: 'Rareș Ilie',
                            role: 'Match coach',
                            photo: ''
                        }
                    ]
                },
                {
                    id: 'marketing',
                    name: 'Marketing',
                    description: 'We document the team’s work, run our social channels and prepare materials for events and partners.',
                    photo: '/scene-3.webp',
                    members: [
                        {
                            name: 'Bianca Ene',
                            role: 'Social media',
                            photo: ''
                        },
                        {
                            name: 'Tudor Marinescu',
                            role: 'Photo & video',
                            photo: ''
                        },
                        {
                            name: 'Elena Vasile',
                            role: 'Communication & partners',
                            photo: ''
                        }
                    ]
                }
            ],
            galleryTitle: 'From the workshop',
            galleryLead: 'A few frames from our build sessions and the robot render series.',
            galleryCta: 'See the projects',
            galleryPhotos: [
                '/scene-2.webp',
                '/starter-bot.webp',
                '/scene-1.webp'
            ]
        },
        projects: {
            kicker: 'Projects',
            title: 'Things we have built',
            lead: 'Three different directions, the same approach: test, tune and learn from every run.',
            photo: 'Photo',
            description: 'Description',
            link: 'Link',
            video: 'Video',
            watchVideo: 'Watch on YouTube',
            explore: 'Documentation',
            source: 'Source code',
            prev: 'Previous project',
            next: 'Next project',
            index: 'All projects',
            items: [
                {
                    title: '38550',
                    tag: 'Competition robot',
                    year: '2026',
                    description: 'Our main robot: a modular chassis, lifting arm and intake designed for speed and precision on the field.',
                    photo: '/scene-0.webp',
                    photoAlt: 'Robot 38550 in sunset light',
                    videoPoster: '/scene-3.webp',
                    videoAlt: 'Robot 38550 under a starry sky',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://ftc-docs.firstinspires.org/en/latest/',
                    sourceUrl: 'https://github.com/FIRST-Tech-Challenge/FtcRobotController'
                },
                {
                    title: 'Starter Bot',
                    tag: 'First prototype',
                    year: '2026',
                    description: 'Our first build for new teammates: wiring motors, mapping controls and taking a first spin with the FTC SDK.',
                    photo: '/starter-bot.webp',
                    photoAlt: 'Starter Bot on the workbench',
                    videoPoster: '/scene-1.webp',
                    videoAlt: 'The main robot in daylight',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://ftc-docs.firstinspires.org/en/latest/',
                    sourceUrl: 'https://github.com/FIRST-Tech-Challenge/FtcRobotController'
                },
                {
                    title: 'Path Tracking',
                    tag: 'Navigation experiment',
                    year: '2026',
                    description: 'How closely can a robot follow a curve? We plot a route with Road Runner and measure where the wheels drift off course.',
                    photo: '/path-tracking.webp',
                    photoAlt: 'A robot tracing a glowing orange curve',
                    videoPoster: '/scene-2.webp',
                    videoAlt: 'The team robot in warm light',
                    videoUrl: 'https://www.youtube.com/@Nicolaucybercraft',
                    exploreUrl: 'https://rr.brott.dev/docs/v1-0/installation/',
                    sourceUrl: 'https://github.com/acmerobotics/road-runner-quickstart'
                }
            ]
        },
        contact: {
            kicker: 'Contact',
            title: 'Say hello',
            lead: 'Want to join the team, plan a partnership or just say hi? Find us on our social channels.',
            profilesTitle: 'Social media',
            note: 'We reply as soon as we can, usually within a few days.',
            cta: 'Sponsorship',
            photo: '/contact-envelope.webp',
            socials: [
                {
                    name: 'Instagram',
                    handle: '@nicolau.cybercraft',
                    url: 'https://www.instagram.com/nicolau.cybercraft'
                },
                {
                    name: 'YouTube',
                    handle: '@Nicolaucybercraft',
                    url: 'https://www.youtube.com/@Nicolaucybercraft'
                },
                {
                    name: 'Facebook',
                    handle: 'CyberCraftCTEN',
                    url: 'https://www.facebook.com/people/CyberCraftCTEN/61594630380644/'
                },
                {
                    name: 'TikTok',
                    handle: '@nicolau.cybercraft',
                    url: 'https://www.tiktok.com/@nicolau.cybercraft'
                }
            ]
        },
        kit: {
            title: 'brand kit',
            lead: 'The visual language of Cybercraft — our mark, palette, type and the rules that keep everything consistent.',
            markTitle: 'Mark & wordmark',
            markBody: 'The CYBERCRAFT wordmark is set in OpenCode Complete with a light weight and open tracking. In the footer it appears as large outlined techno letters; in tight spaces we use lowercase “cybercraft”.',
            markNote: 'Leave clear space of at least half the mark’s height on all sides. Keep it on dark surfaces and never stretch or recolour it.',
            colorsTitle: 'Palette',
            typographyTitle: 'Typography',
            display: 'Display',
            displayBody: 'OpenCode Complete for large headings and the footer wordmark. Light strokes, tight tracking and generous scale.',
            body: 'Body',
            bodyBody: 'Space Grotesk Variable for paragraphs, labels and navigation. Clean geometric shapes that read well on the dotted dark background.',
            voiceTitle: 'Voice & usage',
            voiceBody: 'Direct, plain and uncluttered. We let the robots and the workshop speak first, and the dotted background stays consistent across every page.',
            palette: [
                [
                    'nightfall',
                    '#070a10',
                    'Dotted background'
                ],
                [
                    'signal blue',
                    '#a7ceff',
                    'Primary accent'
                ],
                [
                    'steel',
                    '#8c99ad',
                    'Footer mark'
                ],
                [
                    'ice',
                    '#d8dfea',
                    'Body and links'
                ],
                [
                    'muted',
                    '#7d8a9e',
                    'Captions'
                ],
                [
                    'spark',
                    '#00f0ff',
                    'Ambient glow'
                ]
            ]
        },
        sponsorship: {
            title: 'sponsorship',
            lead: 'Help a student robotics team turn sketches into working machines. Every partnership means parts, tools and room to learn.',
            whyTitle: 'Why sponsor us',
            why: [
                [
                    '01 / hands-on',
                    'Real engineering',
                    'Members design, machine, wire and program robots from the first prototype to the practice field.'
                ],
                [
                    '02 / community',
                    'Open workshops',
                    'We host sessions where new builders pick up a tool and write their first control loop.'
                ],
                [
                    '03 / visibility',
                    'Shared story',
                    'Partners appear alongside our builds on the site and across Instagram, YouTube, Facebook and TikTok.'
                ]
            ],
            tiersTitle: 'Partnership tiers',
            tiers: [
                [
                    'platinum',
                    'Headline partner featured on the site, event banners and our video coverage.'
                ],
                [
                    'gold',
                    'Core supporter with logo placement, build credits and invitations to demos and workshops.'
                ],
                [
                    'parts & mentorship',
                    'Motors, electronics, machining, software licences, workspace or mentors — every contribution moves a robot forward.'
                ]
            ],
            ctaTitle: 'Let’s talk',
            ctaBody: 'Financial support, components, services or mentorship — reach out on social media and we will set up a conversation.',
            cta: 'Contact'
        },
        legal: {
            title: 'legal',
            lead: 'Terms, privacy and content information for the Cybercraft website. Last updated: 2026.',
            aboutTitle: 'About this site',
            aboutP1: 'This site introduces Cybercraft, a student robotics team: our members, workshop projects, open sessions and partners. Content may change as new builds are published.',
            aboutP2: 'External links to documentation, repositories or social platforms are provided for convenience; their content and policies belong to their owners.',
            privacyTitle: 'Privacy',
            privacyP1: 'We run no user accounts, advertising trackers or analytics here, and we collect no personal data through web forms.',
            privacyP2: 'If you message us on Instagram, Facebook or another channel, your message is handled by that platform and by the team solely to reply to you.',
            cookiesTitle: 'Cookies & local storage',
            cookiesBody: 'No tracking cookies are set. Your browser may store the chosen language and static assets for faster loading; you can clear that data in your browser settings.',
            assetsTitle: 'Content & brand assets',
            assetsP1: 'Text, photos, graphics and the Cybercraft mark belong to the team or credited partners. You may link to our pages and mention our name accurately; please ask before reusing our logo or robot photography.',
            assetsP2: 'Colour, typography and usage guidance live in the',
            cta: 'Contact the team'
        },
        common: {
            backHome: 'Back home',
            more: 'More'
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/navbar/wrappers/NavBar.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NavBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Wrapper React peste <nav-bar>. Atributele se seteaza imperativ (custom elements). */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
function NavBar({ items, placeholder = false, active, routing = 'history', theme, sticky = true, magnetic = true, onNavigate, onEvent }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavBar.useEffect": ()=>{
            if (placeholder) return;
            let disposed = false;
            __turbopack_context__.A("[project]/app/navbar/nav-bar.js [app-client] (ecmascript, async loader)").then({
                "NavBar.useEffect": ()=>{
                    const el = ref.current;
                    if (disposed || !el) return;
                    if (el._nb) el._nb.opts.onNavigate = onNavigate || null;
                }
            }["NavBar.useEffect"]);
            return ({
                "NavBar.useEffect": ()=>{
                    disposed = true;
                }
            })["NavBar.useEffect"];
        }
    }["NavBar.useEffect"], [
        placeholder
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavBar.useEffect": ()=>{
            const el = ref.current;
            if (!el || placeholder) return;
            for (const [k, v] of [
                [
                    'routing',
                    routing
                ],
                [
                    'magnetic',
                    String(magnetic)
                ],
                [
                    'sticky',
                    String(sticky)
                ],
                [
                    'data-sticky',
                    sticky ? 'true' : 'false'
                ]
            ])el.setAttribute(k, v);
            if (theme) el.setAttribute('data-theme', theme);
            else el.removeAttribute('data-theme');
            if (items !== undefined) {
                if (typeof el.setItems === 'function') el.setItems(items);
                else {
                    el._items = items;
                    el.setAttribute('items', JSON.stringify(items));
                }
            }
            if (active !== undefined) {
                if (typeof el.setActive === 'function') el.setActive(active);
                else el.setAttribute('active', active);
            }
            el._onNavigate = onNavigate || null;
            if (el._nb) el._nb.opts.onNavigate = onNavigate || null;
        }
    }["NavBar.useEffect"], [
        placeholder,
        routing,
        magnetic,
        sticky,
        theme,
        items,
        active,
        onNavigate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavBar.useEffect": ()=>{
            const el = ref.current;
            if (!el || !onEvent) return;
            const fn = {
                "NavBar.useEffect.fn": (e)=>onEvent(e.detail, e)
            }["NavBar.useEffect.fn"];
            el.addEventListener('nb:navigate', fn);
            return ({
                "NavBar.useEffect": ()=>el.removeEventListener('nb:navigate', fn)
            })["NavBar.useEffect"];
        }
    }["NavBar.useEffect"], [
        onEvent
    ]);
    if (placeholder) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav-bar", {
            "data-placeholder": "",
            routing: "off",
            items: JSON.stringify(items)
        }, void 0, false, {
            fileName: "[project]/app/navbar/wrappers/NavBar.jsx",
            lineNumber: 63,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav-bar", {
        ref: ref,
        items: JSON.stringify(items),
        active: active,
        routing: routing
    }, void 0, false, {
        fileName: "[project]/app/navbar/wrappers/NavBar.jsx",
        lineNumber: 65,
        columnNumber: 10
    }, this);
}
_s(NavBar, "Wdt4g5hvlHrfxY62RERbbhCSlUk=");
_c = NavBar;
var _c;
__turbopack_context__.k.register(_c, "NavBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useRouterBFCache", {
    enumerable: true,
    get: function() {
        return useRouterBFCache;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// When the flag is disabled, only track the currently active tree
const MAX_BF_CACHE_ENTRIES = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
function useRouterBFCache(activeTree, activeRenderTree, activeStateKey) {
    // The currently active entry. The entries form a linked list, sorted in
    // order of most recently active. This allows us to reuse parts of the list
    // without cloning, unless there's a reordering or removal.
    // TODO: Once we start tracking back/forward history at each route level,
    // we should use the history order instead. In other words, when traversing
    // to an existing entry as a result of a popstate event, we should maintain
    // the existing order instead of moving it to the front of the list. I think
    // an initial implementation of this could be to pass an incrementing id
    // to history.pushState/replaceState, then use that here for ordering.
    const [prevActiveEntry, setPrevActiveEntry] = (0, _react.useState)(()=>{
        const initialEntry = {
            tree: activeTree,
            renderTree: activeRenderTree,
            stateKey: activeStateKey,
            next: null
        };
        return initialEntry;
    });
    if (prevActiveEntry.tree === activeTree) {
        // Fast path. The active tree hasn't changed, so we can reuse the
        // existing state.
        return prevActiveEntry;
    }
    // The route tree changed. Note that this doesn't mean that the tree changed
    // *at this level* — the change may be due to a child route. Either way, we
    // need to either add or update the router tree in the bfcache.
    //
    // The rest of the code looks more complicated than it actually is because we
    // can't mutate the state in place; we have to copy-on-write.
    // Create a new entry for the active cache key. This is the head of the new
    // linked list.
    const newActiveEntry = {
        tree: activeTree,
        renderTree: activeRenderTree,
        stateKey: activeStateKey,
        next: null
    };
    // We need to append the old list onto the new list. If the head of the new
    // list was already present in the cache, then we'll need to clone everything
    // that came before it. Then we can reuse the rest.
    let n = 1;
    let oldEntry = prevActiveEntry;
    let clonedEntry = newActiveEntry;
    while(oldEntry !== null && n < MAX_BF_CACHE_ENTRIES){
        if (oldEntry.stateKey === activeStateKey) {
            // Fast path. This entry in the old list that corresponds to the key that
            // is now active. We've already placed a clone of this entry at the front
            // of the new list. We can reuse the rest of the old list without cloning.
            // NOTE: We don't need to worry about eviction in this case because we
            // haven't increased the size of the cache, and we assume the max size
            // is constant across renders. If we were to change it to a dynamic limit,
            // then the implementation would need to account for that.
            clonedEntry.next = oldEntry.next;
            break;
        } else {
            // Clone the entry and append it to the list.
            n++;
            const entry = {
                tree: oldEntry.tree,
                renderTree: oldEntry.renderTree,
                stateKey: oldEntry.stateKey,
                next: null
            };
            clonedEntry.next = entry;
            clonedEntry = entry;
        }
        oldEntry = oldEntry.next;
    }
    setPrevActiveEntry(newActiveEntry);
    return newActiveEntry;
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Browser variant of `./client-boundary-params`. In the browser the params and
// searchParams are created at render time rather than dynamically tracked.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createClientParams: null,
    createClientSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createClientParams: function() {
        return _paramsbrowser.createRenderParamsFromClient;
    },
    createClientSearchParams: function() {
        return _searchparamsbrowser.createRenderSearchParamsFromClient;
    }
});
const _paramsbrowser = __turbopack_context__.r("[project]/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)");
const _searchparamsbrowser = __turbopack_context__.r("[project]/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-page.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientPageRoot", {
    enumerable: true,
    get: function() {
        return ClientPageRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientPageRoot({ Component, serverProvidedParams }) {
    let searchParams;
    let params;
    if (serverProvidedParams !== null) {
        searchParams = serverProvidedParams.searchParams;
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params as
        // props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
        // This is an intentional behavior change: when Cache Components is enabled,
        // client segments receive the "canonical" search params, not the
        // rewritten ones. Users should either call useSearchParams directly or pass
        // the rewritten ones in from a Server Component.
        // TODO: Log a deprecation error when this object is accessed
        searchParams = (0, _routeparams.urlSearchParamsToParsedUrlQuery)((0, _react.use)(_hooksclientcontextsharedruntime.SearchParamsContext));
    }
    const clientSearchParams = (0, _clientboundaryparams.createClientSearchParams)(searchParams);
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        params: clientParams,
        searchParams: clientSearchParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-segment.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientSegmentRoot", {
    enumerable: true,
    get: function() {
        return ClientSegmentRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientSegmentRoot({ Component, slots, serverProvidedParams }) {
    let params;
    if (serverProvidedParams !== null) {
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params
        // as props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
    }
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        ...slots,
        params: clientParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return _impl.InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return _impl.PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return _impl.RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return _impl.SlotMarker;
    }
});
const _impl = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return SlotMarker;
    }
});
const InstantValidationBoundaryContext = null;
const PlaceValidationBoundaryBelowThisLevel = null;
const RenderValidationBoundaryAtThisLevel = null;
const SlotMarker = null;
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    LoadingBoundaryProvider: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    LoadingBoundaryProvider: function() {
        return LoadingBoundaryProvider;
    },
    /**
 * OuterLayoutRouter handles the current segment as well as <Offscreen> rendering of other segments.
 * It can be rendered next to each other with a different `parallelRouterKey`, allowing for Parallel routes.
 */ default: function() {
        return OuterLayoutRouter;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _unresolvedthenable = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/unresolved-thenable.js [app-client] (ecmascript)");
const _errorboundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/error-boundary.js [app-client] (ecmascript)");
const _disablesmoothscroll = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)");
const _redirectboundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/redirect-boundary.js [app-client] (ecmascript)");
const _errorboundary1 = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/http-access-fallback/error-boundary.js [app-client] (ecmascript)");
const _boundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)");
const _createsegmentkey = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/router-reducer/create-segment-key.browser.js [app-client] (ecmascript)");
const _bfcachestatemanager = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)");
const _apppaths = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/app-paths.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _rendertree = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/render-tree.js [app-client] (ecmascript)");
/**
 * Resolve the root scroll padding used by the viewport check.
 *
 * Computed lengths serialize as pixels, but percentages remain relative to
 * the scrollport. Preserve the existing behavior for values that still
 * contain unresolved CSS math.
 */ function getScrollPaddingTopInPixels(htmlElement, viewportHeight) {
    const scrollPaddingTop = getComputedStyle(htmlElement).scrollPaddingTop;
    const value = Number.parseFloat(scrollPaddingTop);
    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }
    if (scrollPaddingTop.endsWith('px')) {
        return value;
    }
    if (scrollPaddingTop.endsWith('%')) {
        return value / 100 * viewportHeight;
    }
    return 0;
}
/**
 * Check where the top corner of the HTMLElement is relative to the usable
 * viewport.
 *
 * Scroll padding is resolved lazily so an empty Fragment does not trigger a
 * computed style read. The caller caches the value for the second check.
 */ function getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) {
    const rects = instance.getClientRects();
    if (rects.length === 0) {
        return 0;
    }
    let elementTop = Number.POSITIVE_INFINITY;
    for(let i = 0; i < rects.length; i++){
        const rect = rects[i];
        if (rect.top < elementTop) {
            elementTop = rect.top;
        }
    }
    return elementTop >= getScrollPaddingTop() && elementTop <= viewportHeight ? 1 : 2;
}
/**
 * Find the DOM node for a hash fragment.
 * If `top` the page has to scroll to the top of the page. This mirrors the browser's behavior.
 * If the hash fragment is an id, the page has to scroll to the element with that id.
 * If the hash fragment is a name, the page has to scroll to the first element with that name.
 */ function getHashFragmentDomNode(hashFragment) {
    // If the hash fragment is `top` the page has to scroll to the top of the page.
    if (hashFragment === 'top') {
        return document.body;
    }
    // If the hash fragment is an id, the page has to scroll to the element with that id.
    return document.getElementById(hashFragment) ?? // If the hash fragment is a name, the page has to scroll to the first element with that name.
    document.getElementsByName(hashFragment)[0] ?? null;
}
/**
 * Uses Fragment refs for scrolling.
 * Does not focus the first host descendant.
 */ function InnerScrollHandler(props) {
    const childrenRef = _react.default.useRef(null);
    (0, _react.useLayoutEffect)(()=>{
        const { scrollRef: scrollHandlerRef, renderTree } = props;
        const scrollRef = scrollHandlerRef.forceScroll ? scrollHandlerRef.scrollRef : renderTree.data.scrollRef;
        if (scrollRef === null || !scrollRef.current) return;
        let instance = null;
        const hashFragment = scrollHandlerRef.hashFragment;
        if (hashFragment) {
            instance = getHashFragmentDomNode(hashFragment);
            if (instance === null) {
                // A missing hash target is still a handled scroll intent. Do not
                // fall back to the route Fragment or leave the intent pending.
                scrollRef.current = false;
                scrollHandlerRef.onlyHashChange = false;
                scrollHandlerRef.hashFragment = null;
                return;
            }
        } else {
            instance = childrenRef.current;
        }
        // If there is no DOM node this layout-router level is skipped. It'll be handled higher-up in the tree.
        if (instance === null) {
            return;
        }
        let didHandleScroll = false;
        (0, _disablesmoothscroll.disableSmoothScrollDuringRouteTransition)(()=>{
            const htmlElement = document.documentElement;
            let viewportHeight = null;
            let initialTargetState = null;
            let scrollPaddingTop = null;
            const getScrollPaddingTop = ()=>{
                if (scrollPaddingTop === null) {
                    // Reuse the style and layout update from the geometry read.
                    scrollPaddingTop = getScrollPaddingTopInPixels(htmlElement, viewportHeight);
                }
                return scrollPaddingTop;
            };
            if (!hashFragment) {
                // Store the current viewport height because reading `clientHeight` causes a reflow,
                // and it won't change during this function.
                viewportHeight = htmlElement.clientHeight;
                initialTargetState = getScrollTargetState(instance, viewportHeight, getScrollPaddingTop);
                // An empty Fragment is not a scroll target. In particular, avoid
                // React's sibling fallback and leave the scroll signal available
                // for another changed segment.
                if (initialTargetState === 0) {
                    return;
                }
            }
            didHandleScroll = true;
            // Mark as scrolled so no other segment scrolls for this navigation.
            scrollRef.current = false;
            // This handler intentionally leaves focus untouched; resetting focus on
            // navigation is deferred.
            // In case of hash scroll, we only need to scroll the element into view
            if (hashFragment) {
                instance.scrollIntoView();
                return;
            }
            // If the element's top edge is already in the viewport, exit early.
            if (initialTargetState === 1) {
                return;
            }
            // Otherwise, try scrolling go the top of the document to be backward compatible with pages
            // scrollIntoView() called on `<html/>` element scrolls horizontally on chrome and firefox (that shouldn't happen)
            // We could use it to scroll horizontally following RTL but that also seems to be broken - it will always scroll left
            // scrollLeft = 0 also seems to ignore RTL and manually checking for RTL is too much hassle so we will scroll just vertically
            htmlElement.scrollTop = 0;
            // Scroll to domNode if domNode is not in viewport when scrolled to top of document
            if (getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) === 2) {
                // Scroll into view doesn't scroll horizontally by default when not needed
                instance.scrollIntoView();
            }
        }, {
            // We will force layout by querying domNode position
            dontForceLayout: true,
            onlyHashChange: scrollHandlerRef.onlyHashChange
        });
        if (!didHandleScroll) {
            return;
        }
        // Mutate after scrolling so that it can be read by `disableSmoothScrollDuringRouteTransition`
        scrollHandlerRef.onlyHashChange = false;
        scrollHandlerRef.hashFragment = null;
    }, // but be prepared for lots of manual testing.
    undefined);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Fragment, {
        ref: childrenRef,
        children: props.children
    });
}
function ScrollHandler({ children, renderTree }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerScrollHandler, {
        scrollRef: context.scrollRef,
        renderTree: renderTree,
        children: children
    });
}
/**
 * InnerLayoutRouter handles rendering the provided segment based on the cache.
 */ function InnerLayoutRouter({ tree, segmentPath, debugNameContext, renderTree, params, url, isActive }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    const parentNavPromises = (0, _react.useContext)(_hooksclientcontextsharedruntime.NavigationPromisesContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    // `rsc` represents the renderable node for this segment.
    // If this segment has a `prefetchRsc`, it's the statically prefetched data.
    // We should use that on initial render instead of `rsc`. Then we'll switch
    // to `rsc` when the dynamic response streams in.
    //
    // If no prefetch data is available, then we go straight to rendering `rsc`.
    const resolvedPrefetchRsc = renderTree.data.prefetchRsc !== null ? renderTree.data.prefetchRsc : renderTree.data.rsc;
    // We use `useDeferredValue` to handle switching between the prefetched and
    // final values. The second argument is returned on initial render, then it
    // re-renders with the first argument.
    const rsc = (0, _react.useDeferredValue)(renderTree.data.rsc, resolvedPrefetchRsc);
    // `rsc` is either a React node or a promise for a React node, except we
    // special case `null` to represent that this segment's data is missing. If
    // it's a promise, we need to unwrap it so we can determine whether or not the
    // data is missing.
    let resolvedRsc;
    if ((0, _rendertree.isDeferredRsc)(rsc)) {
        const unwrappedRsc = (0, _react.use)(rsc);
        if (unwrappedRsc === null) {
            // If the promise was resolved to `null`, it means the data for this
            // segment was not returned by the server. Suspend indefinitely. When this
            // happens, the router is responsible for triggering a new state update to
            // un-suspend this segment.
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = unwrappedRsc;
    } else {
        // This is not a deferred RSC promise. Don't need to unwrap it.
        if (rsc === null) {
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = rsc;
    }
    // In dev, we create a NavigationPromisesContext containing the instrumented promises that provide
    // `useSelectedLayoutSegment` and `useSelectedLayoutSegments`.
    // Promises are cached outside of render to survive suspense retries.
    let navigationPromises = null;
    if ("TURBOPACK compile-time truthy", 1) {
        const { createNestedLayoutNavigationPromises } = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation-devtools.js [app-client] (ecmascript)");
        navigationPromises = createNestedLayoutNavigationPromises(tree, parentNavPromises);
    }
    let children = resolvedRsc;
    if (navigationPromises) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_hooksclientcontextsharedruntime.NavigationPromisesContext.Provider, {
            value: navigationPromises,
            children: resolvedRsc
        });
    }
    children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: tree,
            parentRenderTree: renderTree,
            parentSegmentPath: segmentPath,
            parentParams: params,
            // This is always set to null as we enter a child segment. It's
            // populated by LoadingBoundaryProvider the next time we reach a
            // loading boundary.
            parentLoadingData: null,
            debugNameContext: debugNameContext,
            // TODO-APP: overriding of url for parallel routes
            url: url,
            isActive: isActive
        },
        children: children
    });
    return children;
}
function LoadingBoundaryProvider({ loading, children }) {
    // Provides the data needed to render a loading.tsx boundary, via context.
    //
    // loading.tsx creates a Suspense boundary around each of a layout's child
    // slots. (Might be bit confusing to think about the data flow, but: if
    // loading.tsx and layout.tsx are in the same directory, they are assigned
    // to the same render tree.)
    //
    // This provider component does not render the Suspense boundary directly;
    // that's handled by LoadingBoundary.
    //
    // TODO: For simplicity, we should combine this provider with LoadingBoundary
    // and render the Suspense boundary directly. The only real benefit of doing
    // it separately is so that when there are multiple parallel routes, we only
    // send the boundary data once, rather than once per child. But that's a
    // negligible benefit and can be achieved via caching instead.
    const parentContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
    if (parentContext === null) {
        return children;
    }
    // All values except for parentLoadingData are the same as the parent context.
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: parentContext.parentTree,
            parentRenderTree: parentContext.parentRenderTree,
            parentSegmentPath: parentContext.parentSegmentPath,
            parentParams: parentContext.parentParams,
            parentLoadingData: loading,
            debugNameContext: parentContext.debugNameContext,
            url: parentContext.url,
            isActive: parentContext.isActive
        },
        children: children
    });
}
/**
 * Renders suspense boundary with the provided "loading" property as the fallback.
 * If no loading property is provided it renders the children without a suspense boundary.
 */ function LoadingBoundary({ name, loading, children }) {
    // TODO: For LoadingBoundary, and the other built-in boundary types, don't
    // wrap in an extra function component if no user-defined boundary is
    // provided. In other words, inline this conditional wrapping logic into
    // the parent component. More efficient and keeps unnecessary junk out of
    // the component stack.
    if (loading !== null) {
        const loadingRsc = loading[0];
        const loadingStyles = loading[1];
        const loadingScripts = loading[2];
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Suspense, {
            name: name,
            fallback: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
                children: [
                    loadingStyles,
                    loadingScripts,
                    loadingRsc
                ]
            }),
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
function OuterLayoutRouter({ parallelRouterKey, error, errorStyles, errorScripts, templateStyles, templateScripts, template, notFound, forbidden, unauthorized, segmentViewBoundaries }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.LayoutRouterContext);
    if (!context) {
        throw new Error('invariant expected layout router to be mounted');
    }
    const { parentTree, parentRenderTree, parentSegmentPath, parentParams, parentLoadingData, url, isActive, debugNameContext } = context;
    // Get the render tree for this segment by reading it from the parent segment's
    // child map.
    const parentTreeSegment = parentTree[0];
    const segmentPath = parentSegmentPath === null ? // the code. We should clean this up.
    [
        parallelRouterKey
    ] : parentSegmentPath.concat([
        parentTreeSegment,
        parallelRouterKey
    ]);
    // The "state" key of a segment is the one passed to React. In the browser it
    // represents the identity of the UI tree. Whenever the state key changes,
    // the tree is recreated and the state is reset. In the App Router model,
    // search params do not cause state to be lost, so two segments with the same
    // segment path but different search params should have the same state key.
    // On the server, the key describes the segment's structure instead, so it
    // stays the same when unknown params become known during HTML resume.
    //
    // Whether the data can be reused is tracked separately, by the segment
    // cache's vary paths.
    const activeTree = parentTree[1][parallelRouterKey];
    const activeRenderTree = parentRenderTree.slots?.get(parallelRouterKey);
    if (activeTree === undefined || activeRenderTree === undefined) {
        // Could not find a matching segment. The client tree is inconsistent with
        // the server tree. Suspend indefinitely; the router will have already
        // detected the inconsistency when handling the server response, and
        // triggered a refresh of the page to recover.
        (0, _react.use)(_unresolvedthenable.unresolvedThenable);
    }
    let maybeValidationBoundaryId = null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const activeSegment = activeTree[0];
    const activeStateKey = (0, _createsegmentkey.createSegmentKey)(activeSegment);
    // At each level of the route tree, not only do we render the currently
    // active segment — we also render the last N segments that were active at
    // this level inside a hidden <Activity> boundary, to preserve their state
    // if or when the user navigates to them again.
    //
    // bfcacheEntry is a linked list of FlightRouterStates.
    let bfcacheEntry = (0, _bfcachestatemanager.useRouterBFCache)(activeTree, activeRenderTree, activeStateKey);
    let children = [];
    do {
        const tree = bfcacheEntry.tree;
        const renderTree = bfcacheEntry.renderTree;
        const stateKey = bfcacheEntry.stateKey;
        const segment = tree[0];
        /*
    - Error boundary
      - Only renders error boundary if error component is provided.
      - Rendered for each segment to ensure they have their own error state.
      - When gracefully degrade for bots, skip rendering error boundary.
    - Loading boundary
      - Only renders suspense boundary if loading components is provided.
      - Rendered for each segment to ensure they have their own loading state.
      - Passed to the router during rendering to ensure it can be immediately rendered when suspending on a Flight fetch.
  */ let segmentBoundaryTriggerNode = null;
        let segmentViewStateNode = null;
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentBoundaryTriggerNode, SegmentViewStateNode } = __turbopack_context__.r("[project]/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            const pagePrefix = (0, _apppaths.normalizeAppPath)(url);
            segmentViewStateNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentViewStateNode, {
                page: pagePrefix
            }, pagePrefix);
            segmentBoundaryTriggerNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
                children: /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentBoundaryTriggerNode, {})
            });
        }
        let params = parentParams;
        if (Array.isArray(segment)) {
            // This segment contains a route param. Accumulate these as we traverse
            // down the router tree. The result represents the set of params that
            // the layout/page components are permitted to access below this point.
            const paramName = segment[0];
            const paramCacheKey = segment[1];
            const paramType = segment[2];
            const paramValue = (0, _routeparams.getParamValueFromCacheKey)(paramCacheKey, paramType);
            if (paramValue !== null) {
                params = {
                    ...parentParams,
                    [paramName]: paramValue
                };
            }
        }
        const debugName = getBoundaryDebugNameFromSegment(segment);
        // `debugNameContext` represents the nearest non-"virtual" parent segment.
        // `getBoundaryDebugNameFromSegment` returns undefined for virtual segments.
        // So if `debugName` is undefined, the context is passed through unchanged.
        const childDebugNameContext = debugName ?? debugNameContext;
        // In practical terms, clicking this name in the Suspense DevTools
        // should select the child slots of that layout.
        //
        // So the name we apply to the Activity boundary is actually based on
        // the nearest parent segments.
        //
        // We skip over "virtual" parents, i.e. ones inserted by Next.js that
        // don't correspond to application-defined code.
        const isVirtual = debugName === undefined;
        const debugNameToDisplay = isVirtual ? undefined : debugNameContext;
        let templateValue = /*#__PURE__*/ (0, _jsxruntime.jsxs)(ScrollHandler, {
            renderTree: renderTree,
            children: [
                /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary.ErrorBoundary, {
                    errorComponent: error,
                    errorStyles: errorStyles,
                    errorScripts: errorScripts,
                    children: /*#__PURE__*/ (0, _jsxruntime.jsx)(LoadingBoundary, {
                        name: debugNameToDisplay,
                        // TODO: The loading module data for a segment is stored on the
                        // parent, then applied to each of that parent segment's
                        // parallel route slots. In the simple case where there's only
                        // one parallel route (the `children` slot), this is no
                        // different from if the loading module data were stored on the
                        // child directly. But I'm not sure this actually makes sense
                        // when there are multiple parallel routes. It's not a huge
                        // issue because you always have the option to define a narrower
                        // loading boundary for a particular slot. But this sort of
                        // smells like an implementation accident to me.
                        loading: parentLoadingData,
                        children: /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary1.HTTPAccessFallbackBoundary, {
                            notFound: notFound,
                            forbidden: forbidden,
                            unauthorized: unauthorized,
                            children: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_redirectboundary.RedirectBoundary, {
                                children: [
                                    /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerLayoutRouter, {
                                        url: url,
                                        tree: tree,
                                        params: params,
                                        renderTree: renderTree,
                                        segmentPath: segmentPath,
                                        debugNameContext: childDebugNameContext,
                                        isActive: isActive && stateKey === activeStateKey
                                    }),
                                    segmentBoundaryTriggerNode
                                ]
                            })
                        })
                    })
                }),
                segmentViewStateNode
            ]
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(_approutercontextsharedruntime.TemplateContext.Provider, {
            value: templateValue,
            children: [
                templateStyles,
                templateScripts,
                template
            ]
        }, stateKey);
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentStateProvider } = __turbopack_context__.r("[project]/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        children.push(child);
        bfcacheEntry = bfcacheEntry.next;
    }while (bfcacheEntry !== null)
    return children;
}
function getBoundaryDebugNameFromSegment(segment) {
    if (segment === '/') {
        // Reached the root
        return '/';
    }
    if (typeof segment === 'string') {
        if (isVirtualLayout(segment)) {
            return undefined;
        } else {
            return segment + '/';
        }
    }
    const paramCacheKey = segment[1];
    return paramCacheKey + '/';
}
function isVirtualLayout(segment) {
    return(// (like __PAGE__ and __DEFAULT__) to avoid collisions with
    // user-defined route groups.
    segment === '(__SLOT__)');
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return RenderFromTemplateContext;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
function RenderFromTemplateContext() {
    const children = (0, _react.useContext)(_approutercontextsharedruntime.TemplateContext);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedParams = new WeakMap();
function makeDynamicallyTrackedParamsWithDevWarnings(underlyingParams) {
    const cachedParams = CachedParams.get(underlyingParams);
    if (cachedParams) {
        return cachedParams;
    }
    const promise = Promise.resolve(underlyingParams);
    const proxiedProperties = new Set();
    Object.keys(underlyingParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (proxiedProperties.has(prop)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('params', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return _reflect.ReflectAdapter.set(target, prop, value, receiver);
        },
        ownKeys (target) {
            warnForEnumeration();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingParams;
    CachedParams.set(underlyingParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A param property was accessed directly with ${expression}. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForEnumeration() {
    console.error(`params are being enumerated. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderParamsFromClient(clientParams) {
    return makeDynamicallyTrackedParamsWithDevWarnings(clientParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const createRenderParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)").createRenderParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedSearchParams = new WeakMap();
function makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams) {
    const cachedSearchParams = CachedSearchParams.get(underlyingSearchParams);
    if (cachedSearchParams) {
        return cachedSearchParams;
    }
    const proxiedProperties = new Set();
    const promise = Promise.resolve(underlyingSearchParams);
    Object.keys(underlyingSearchParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return Reflect.set(target, prop, value, receiver);
        },
        has (target, prop) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeHasCheckingStringProperty)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return Reflect.has(target, prop);
        },
        ownKeys (target) {
            warnForSyncSpread();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingSearchParams;
    CachedSearchParams.set(underlyingSearchParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A searchParam property was accessed directly with ${expression}. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForSyncSpread() {
    console.error(`The keys of \`searchParams\` were accessed directly. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderSearchParamsFromClient(underlyingSearchParams) {
    return makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const createRenderSearchParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)").createRenderSearchParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IconMark", {
    enumerable: true,
    get: function() {
        return IconMark;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const IconMark = ()=>{
    if (typeof window !== 'undefined') {
        return null;
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)("meta", {
        name: "\xabnxt-icon\xbb"
    });
};
}),"[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReflectAdapter", {
    enumerable: true,
    get: function() {
        return ReflectAdapter;
    }
});
class ReflectAdapter {
    static get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(target);
        }
        return value;
    }
    static set(target, prop, value, receiver) {
        return Reflect.set(target, prop, value, receiver);
    }
    static has(target, prop) {
        return Reflect.has(target, prop);
    }
    static deleteProperty(target, prop) {
        return Reflect.deleteProperty(target, prop);
    }
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * Run function with `scroll-behavior: auto` applied to `<html/>`.
 * This css change will be reverted after the function finishes.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "disableSmoothScrollDuringRouteTransition", {
    enumerable: true,
    get: function() {
        return disableSmoothScrollDuringRouteTransition;
    }
});
function disableSmoothScrollDuringRouteTransition(fn, options = {}) {
    // if only the hash is changed, we don't need to disable smooth scrolling
    // we only care to prevent smooth scrolling when navigating to a new page to avoid jarring UX
    if (options.onlyHashChange) {
        fn();
        return;
    }
    const htmlElement = document.documentElement;
    const hasDataAttribute = htmlElement.dataset.scrollBehavior === 'smooth';
    if (!hasDataAttribute) {
        // Warn if smooth scrolling is detected but no data attribute is present
        if (("TURBOPACK compile-time value", "development") === 'development' && getComputedStyle(htmlElement).scrollBehavior === 'smooth') {
            const { warnOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
            warnOnce('Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, ' + 'add `data-scroll-behavior="smooth"` to your <html> element. ' + 'Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior');
        }
        // No smooth scrolling configured, run directly without style manipulation
        fn();
        return;
    }
    // Proceed with temporarily disabling smooth scrolling
    const existing = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = 'auto';
    if (!options.dontForceLayout) {
        // In Chrome-based browsers we need to force reflow before calling `scrollTo`.
        // Otherwise it will not pickup the change in scrollBehavior
        // More info here: https://github.com/vercel/next.js/issues/40719#issuecomment-1336248042
        htmlElement.getClientRects();
    }
    fn();
    htmlElement.style.scrollBehavior = existing;
}
}),"[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// This regex will have fast negatives meaning valid identifiers may not pass
// this test. However this is only used during static generation to provide hints
// about why a page bailed out of some or all prerendering and we can use bracket notation
// for example while `ಠ_ಠ` is a valid identifier it's ok to print `searchParams['ಠ_ಠ']`
// even if this would have been fine too `searchParams.ಠ_ಠ`
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    describeHasCheckingStringProperty: null,
    describeStringPropertyAccess: null,
    wellKnownProperties: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    describeHasCheckingStringProperty: function() {
        return describeHasCheckingStringProperty;
    },
    describeStringPropertyAccess: function() {
        return describeStringPropertyAccess;
    },
    wellKnownProperties: function() {
        return wellKnownProperties;
    }
});
const isDefinitelyAValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function describeStringPropertyAccess(target, prop) {
    if (isDefinitelyAValidIdentifier.test(prop)) {
        return `\`${target}.${prop}\``;
    }
    return `\`${target}[${JSON.stringify(prop)}]\``;
}
function describeHasCheckingStringProperty(target, prop) {
    const stringifiedProp = JSON.stringify(prop);
    return `\`Reflect.has(${target}, ${stringifiedProp})\`, \`${stringifiedProp} in ${target}\`, or similar`;
}
const wellKnownProperties = new Set([
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'toString',
    'valueOf',
    'toLocaleString',
    // Promise prototype
    'then',
    'catch',
    'finally',
    // React Promise extension
    'status',
    // 'value',
    // 'error',
    // React introspection
    'displayName',
    '_debugInfo',
    // Common tested properties
    'toJSON',
    '$$typeof',
    '__esModule',
    // Tested by flight when checking for iterables
    '@@iterator'
]);
})]})(),"[project]/node_modules/next/navigation.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
})]);

//# sourceMappingURL=_0aaa_k5ro-1dy._.js.map