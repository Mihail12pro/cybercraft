module.exports=[(()=>{"use strict";return["[project]/app/LanguageProvider.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/i18n.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const LANG_KEY = 'cybercraft_lang';
const defaultContent = {
    settings: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultSettings"]
    },
    ro: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["copy"].ro,
    en: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["copy"].en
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
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])({
    lang: 'ro',
    setLang: ()=>{},
    t: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["copy"].ro,
    settings: defaultContent.settings,
    content: defaultContent,
    saveContent: ()=>{},
    resetContent: ()=>{},
    importContent: ()=>null,
    exportContent: ()=>'{}'
});
function LanguageProvider({ children }) {
    const [lang, setLangState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('ro');
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultContent);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let cancelled = false;
        try {
            const saved = window.localStorage.getItem(LANG_KEY);
            if (saved === 'ro' || saved === 'en') setLangState(saved);
        } catch  {}
        // public/content.json is the source of truth edited by the local admin
        // tool (tools/admin.py) and published together with the site.
        const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
        fetch(base + '/content.json', {
            cache: 'no-store'
        }).then((res)=>res.ok ? res.json() : null).then((data)=>{
            if (!cancelled && isPlain(data)) {
                setContent(mergeContent(data));
            }
        }).catch(()=>{});
        return ()=>{
            cancelled = true;
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.documentElement.lang = lang;
        try {
            window.localStorage.setItem(LANG_KEY, lang);
        } catch  {}
    }, [
        lang
    ]);
    const setLang = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((next)=>setLangState(next), []);
    const saveContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((next)=>{
        setContent(mergeContent(next));
    }, []);
    const resetContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setContent(mergeContent({}));
    }, []);
    const importContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((raw)=>{
        try {
            const parsed = JSON.parse(raw);
            if (!isPlain(parsed) || !isPlain(parsed.ro) && !isPlain(parsed.en)) return null;
            const merged = mergeContent(parsed);
            setContent(merged);
            return merged;
        } catch  {
            return null;
        }
    }, []);
    const exportContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>JSON.stringify(content, null, 2), [
        content
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            lang,
            setLang,
            t: content[lang],
            settings: content.settings,
            content,
            saveContent,
            resetContent,
            importContent,
            exportContent
        }), [
        lang,
        setLang,
        content,
        saveContent,
        resetContent,
        importContent,
        exportContent
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/LanguageProvider.tsx",
        lineNumber: 140,
        columnNumber: 10
    }, this);
}
function useLanguage() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
}
}),"[project]/app/SiteHeader.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$navbar$2f$wrappers$2f$NavBar$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/navbar/wrappers/NavBar.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/LanguageProvider.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function SiteHeader() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "explore-nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$navbar$2f$wrappers$2f$NavBar$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
}),"[project]/app/i18n.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/app/navbar/wrappers/NavBar.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NavBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/** Wrapper React peste <nav-bar>. Atributele se seteaza imperativ (custom elements). */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
function NavBar({ items, placeholder = false, active, routing = 'history', theme, sticky = true, magnetic = true, onNavigate, onEvent }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (placeholder) return;
        let disposed = false;
        __turbopack_context__.A("[project]/app/navbar/nav-bar.js [app-ssr] (ecmascript, async loader)").then(()=>{
            const el = ref.current;
            if (disposed || !el) return;
            if (el._nb) el._nb.opts.onNavigate = onNavigate || null;
        });
        return ()=>{
            disposed = true;
        };
    }, [
        placeholder
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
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
    }, [
        placeholder,
        routing,
        magnetic,
        sticky,
        theme,
        items,
        active,
        onNavigate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el || !onEvent) return;
        const fn = (e)=>onEvent(e.detail, e);
        el.addEventListener('nb:navigate', fn);
        return ()=>el.removeEventListener('nb:navigate', fn);
    }, [
        onEvent
    ]);
    if (placeholder) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav-bar", {
            "data-placeholder": "",
            routing: "off",
            items: JSON.stringify(items)
        }, void 0, false, {
            fileName: "[project]/app/navbar/wrappers/NavBar.jsx",
            lineNumber: 63,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav-bar", {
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
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__09s8adt5exxjt._.js.map