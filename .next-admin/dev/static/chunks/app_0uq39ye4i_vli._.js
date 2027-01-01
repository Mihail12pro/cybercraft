(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/app/CameraRig.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CameraRig",
    ()=>CameraRig,
    "framing",
    ()=>framing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/OrbitControls.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function framing(aspect) {
    return Math.min(1, aspect * .7);
}
function CameraRig({ locked }) {
    _s();
    const { size: { width, height }, camera, gl } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const aspect = width / height;
    const factor = framing(aspect);
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CameraRig.useMemo[target]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, .78 * factor, 0)
    }["CameraRig.useMemo[target]"], [
        factor
    ]);
    const initialTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(target);
    // Half-diagonal of the CAD bounds at full scale, with a small margin.
    const halfFov = Math.atan(Math.tan(Math.PI * 48 / 360) * Math.min(1, aspect));
    const closest = 2.16 * factor / Math.sin(halfFov);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CameraRig.useEffect": ()=>{
            // In the locked mobile view OrbitControls owns both swipes and wheel zoom.
            if (locked) return;
            const canvas = gl.domElement;
            function wheel(event) {
                if (!event.shiftKey && !event.ctrlKey) event.stopImmediatePropagation();
            }
            canvas.addEventListener('wheel', wheel, true);
            return ({
                "CameraRig.useEffect": ()=>canvas.removeEventListener('wheel', wheel, true)
            })["CameraRig.useEffect"];
        }
    }["CameraRig.useEffect"], [
        gl,
        locked
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "CameraRig.useLayoutEffect": ()=>{
            camera.position.setFromSphericalCoords(5.8, 1.54, 0).add(initialTarget.current);
            camera.lookAt(initialTarget.current);
            camera.updateMatrixWorld();
        }
    }["CameraRig.useLayoutEffect"], [
        camera
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrbitControls"], {
        domElement: gl.domElement,
        target: target,
        enablePan: false,
        minDistance: closest,
        maxDistance: 10,
        minPolarAngle: .14,
        maxPolarAngle: Math.acos((.14 - target.y) / 10),
        rotateSpeed: .62,
        dampingFactor: .075
    }, void 0, false, {
        fileName: "[project]/app/CameraRig.tsx",
        lineNumber: 37,
        columnNumber: 10
    }, this);
}
_s(CameraRig, "vRLljhU8XyFsdFBLYNLXvBXvJYo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c = CameraRig;
var _c;
__turbopack_context__.k.register(_c, "CameraRig");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/Robot.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Robot",
    ()=>Robot,
    "robotSize",
    ()=>robotSize
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/ocean.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/CameraRig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$useEnvironment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/useEnvironment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Gltf.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__q__as__createPortal$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export q as createPortal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robotPass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/robotPass.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
const robotSize = 5.75;
function Robot({ reflection, history, sample, sun, atmosphere, quality, msaa }) {
    _s();
    const base = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || '';
    const { scene: model, materials } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"])(base + '/robot-3855000.glb', false, true);
    const studio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$useEnvironment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnvironment"])({
        files: base + '/robot-studio.hdr'
    });
    const scene = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Robot.useMemo[scene]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]()
    }["Robot.useMemo[scene]"], []);
    const aspect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "Robot.useThree[aspect]": (s)=>s.size.width / s.size.height
    }["Robot.useThree[aspect]"]);
    const factor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["framing"])(aspect);
    const scale = robotSize * factor;
    const offset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Robot.useMemo[offset]": ()=>{
            const box = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]().setFromObject(model, true);
            const center = box.getCenter(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
            center.y = box.min.y;
            return center.negate();
        }
    }["Robot.useMemo[offset]"], [
        model
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Robot.useLayoutEffect": ()=>{
            // Sample the same atmospheric scattering table as the horizon, along
            // the reflection vector. Keep the studio map for broad fill and detail.
            const finish = {
                "Robot.useLayoutEffect.finish": (shader)=>{
                    shader.uniforms.skyView = {
                        value: atmosphere
                    };
                    shader.uniforms.sunDirection = {
                        value: sun
                    };
                    shader.fragmentShader = `
        uniform sampler2D skyView;
        uniform vec3 sunDirection;
      ` + shader.fragmentShader.replace('#include <metalnessmap_fragment>', `
          #include <metalnessmap_fragment>
          roughnessFactor += 0.085 * metalnessFactor;
        `).replace('#include <opaque_fragment>', `
          vec3 r = reflect(-normalize(vViewPosition), normal) * mat3(viewMatrix);
          float az = acos(clamp(dot(normalize(r.xz), normalize(sunDirection.xz)), -1., 1.));
          float el = asin(clamp(abs(r.y),0.,1.));
          vec3 skyLight = texture2D(skyView,vec2(az/PI,sqrt(el/(.5*PI)))).rgb;
          float upper = smoothstep(-.3,.3,r.y);
          // Tint the studio fill with low-angle sky light at dawn and dusk.
          float twilight = smoothstep(-.11,-.015,sunDirection.y)
                         * (1.-smoothstep(.035,.28,sunDirection.y));
          outgoingLight += twilight * vec3(.24,-.11,-.32)
                         * (reflectedLight.indirectSpecular + reflectedLight.indirectDiffuse);
          outgoingLight += material.specularColor * (1.-exp(-skyLight*7.))
                         * mix(.12,.54,upper) * (1.-.6*material.roughness);
          // Keep specular peaks from feeding excessive bloom before AgX.
          float peak = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b);
          if (peak > .55) {
            float excess = peak - .55;
            outgoingLight *= (.55 + .72 * excess / (.72 + excess)) / peak;
          }
          #include <opaque_fragment>
        `);
                }
            }["Robot.useLayoutEffect.finish"];
            const restore = Object.values(materials).map({
                "Robot.useLayoutEffect.restore": (material)=>{
                    const original = material.onBeforeCompile;
                    material.onBeforeCompile = finish;
                    material.needsUpdate = true;
                    return ({
                        "Robot.useLayoutEffect.restore": ()=>{
                            material.onBeforeCompile = original;
                            material.needsUpdate = true;
                        }
                    })["Robot.useLayoutEffect.restore"];
                }
            }["Robot.useLayoutEffect.restore"]);
            model.traverse({
                "Robot.useLayoutEffect": (part)=>{
                    if (part instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) part.castShadow = part.receiveShadow = true;
                }
            }["Robot.useLayoutEffect"]);
            scene.environment = studio;
            return ({
                "Robot.useLayoutEffect": ()=>restore.forEach({
                        "Robot.useLayoutEffect": (reset)=>reset()
                    }["Robot.useLayoutEffect"])
            })["Robot.useLayoutEffect"];
        }
    }["Robot.useLayoutEffect"], [
        materials,
        model,
        scene,
        studio,
        sun,
        atmosphere
    ]);
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const softbox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fill = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mirror = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Robot.useMemo[mirror]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"]()
    }["Robot.useMemo[mirror]"], []);
    const moon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Robot.useMemo[moon]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["moonPosition"])(aspect)).normalize()
    }["Robot.useMemo[moon]"], [
        aspect
    ]);
    const pass = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Robot.useMemo[pass]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robotPass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRobotPass"])(scene, sample, history, quality, msaa)
    }["Robot.useMemo[pass]"], [
        scene,
        sample,
        history,
        quality,
        msaa
    ]);
    const canvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "Robot.useThree[canvas]": (s)=>s.gl.domElement
    }["Robot.useThree[canvas]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Robot.useLayoutEffect": ()=>{
            pass.reset();
            canvas.addEventListener('webglcontextrestored', pass.reset);
            return ({
                "Robot.useLayoutEffect": ()=>{
                    canvas.removeEventListener('webglcontextrestored', pass.reset);
                    pass.dispose();
                }
            })["Robot.useLayoutEffect"];
        }
    }["Robot.useLayoutEffect"], [
        pass,
        canvas
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Robot.useFrame": ({ camera, gl })=>{
            if (!(camera instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"])) return;
            pass.render(gl, camera, sun, scale, {
                "Robot.useFrame": (lightingChanged)=>{
                    if (lightingChanged) {
                        const light = key.current;
                        const day = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(sun.y, -.13, .08);
                        const high = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(sun.y, .01, .45);
                        // The moon takes over as the shadow caster after sunset.
                        light.position.copy(day < .5 ? moon : sun);
                        light.position.y = Math.max(.12, light.position.y);
                        light.position.setLength(6 * factor);
                        light.color.setRGB(.45 + .55 * day, .68 - .21 * day + .49 * high, 1 - .76 * day + .65 * high);
                        light.intensity = .62 * Math.abs(day * 2 - 1) + .72 * high;
                        light.shadow.needsUpdate = true;
                        fill.current.color.setRGB(.46 + .49 * day, .63 + .13 * high, 1 - .42 * day + .4 * high);
                        fill.current.intensity = .28 + .2 * day;
                        softbox.current.color.setRGB(.48 + .52 * day, .66 + .24 * day, 1 - .28 * day);
                        softbox.current.intensity = .32 + .36 * day;
                        scene.environmentIntensity = .165 + .135 * day;
                    }
                    // Reflect the camera across y=0, preserving the real light and shadow
                    // directions. The ocean shader reverses the mirrored image vertically.
                    mirror.copy(camera, false);
                    mirror.position.y *= -1;
                    mirror.quaternion.x *= -1;
                    mirror.quaternion.z *= -1;
                    gl.setRenderTarget(reflection);
                    gl.render(scene, mirror);
                }
            }["Robot.useFrame"]);
        }
    }["Robot.useFrame"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__q__as__createPortal$3e$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: key,
                castShadow: true,
                "shadow-mapSize": [
                    quality.shadow,
                    quality.shadow
                ],
                "shadow-bias": -.0002,
                "shadow-normalBias": .004 * factor,
                "shadow-radius": 2.5,
                "shadow-autoUpdate": false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("orthographicCamera", {
                    attach: "shadow-camera",
                    args: [
                        -3 * factor,
                        3 * factor,
                        3 * factor,
                        -3 * factor,
                        .01,
                        10 * factor
                    ]
                }, void 0, false, {
                    fileName: "[project]/app/Robot.tsx",
                    lineNumber: 144,
                    columnNumber: 7
                }, this)
            }, quality.shadow, false, {
                fileName: "[project]/app/Robot.tsx",
                lineNumber: 141,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hemisphereLight", {
                ref: fill,
                groundColor: "#636b85"
            }, void 0, false, {
                fileName: "[project]/app/Robot.tsx",
                lineNumber: 147,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: softbox,
                position: [
                    -4,
                    6,
                    3
                ]
            }, void 0, false, {
                fileName: "[project]/app/Robot.tsx",
                lineNumber: 148,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    3,
                    3,
                    -4
                ],
                intensity: .56,
                color: "#bad9ff"
            }, void 0, false, {
                fileName: "[project]/app/Robot.tsx",
                lineNumber: 149,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                scale: scale,
                "rotation-y": __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["robotYaw"],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                    object: model,
                    position: offset
                }, void 0, false, {
                    fileName: "[project]/app/Robot.tsx",
                    lineNumber: 151,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/Robot.tsx",
                lineNumber: 150,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/Robot.tsx",
        lineNumber: 140,
        columnNumber: 23
    }, this), scene);
}
_s(Robot, "J901Jd3wgGheICN1NXEMqCeoDtc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$useEnvironment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnvironment"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = Robot;
var _c;
__turbopack_context__.k.register(_c, "Robot");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/SceneOutput.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SceneOutput",
    ()=>SceneOutput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Fbo.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/postprocessing/build/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/Pass.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
// Approximate separable Catmull-Rom with five bilinear reads. Combine the two
// inner weights on each axis and omit the four low-weight corner products.
const upscaleShader = /* glsl */ `
uniform sampler2D source;
varying vec2 coord;

void main(){
  vec2 size = vec2(textureSize(source,0));
  vec2 pixel = coord*size - .5;
  vec2 f = fract(pixel);
  vec2 origin = floor(pixel) + .5;
  vec2 w0 = -.5*f*(1.-f)*(1.-f);
  vec2 w3 = -.5*f*f*(1.-f);
  vec2 w2 = f*(.5+f*(2.-1.5*f));
  vec2 inner = 1.-w0-w3;
  vec2 mid = (origin+w2/inner)/size;
  vec2 lo = (origin-1.)/size;
  vec2 hi = (origin+2.)/size;
  vec3 center = texture2D(source,mid).rgb;
  vec3 sides = texture2D(source,vec2(lo.x,mid.y)).rgb*w0.x
             + texture2D(source,vec2(hi.x,mid.y)).rgb*w3.x;
  vec3 ends = texture2D(source,vec2(mid.x,lo.y)).rgb*w0.y
            + texture2D(source,vec2(mid.x,hi.y)).rgb*w3.y;
  float weight = 1.-(w0.x+w3.x)*(w0.y+w3.y);
  vec3 cubic = (center*inner.x*inner.y+sides*inner.y+ends*inner.x)/weight;

  // Limit undershoot in shadows and overshoot near white highlights.
  vec3 color = clamp(cubic,center*.7,center+.25*(1.-center));
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}`;
function SceneOutput({ width, height, levels, upscale }) {
    _s();
    const { gl, camera } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(width, height, {
        depthBuffer: false
    });
    const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(upscale ? width : 1, upscale ? height : 1, {
        depthBuffer: false
    });
    const effects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const output = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Keep the expensive scene, bloom and AgX passes at internal resolution.
    // Only the final reconstruction runs at the full display resolution.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "SceneOutput.useLayoutEffect": ()=>{
            const bloom = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BloomEffect"]({
                blendFunction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlendFunction"].ADD,
                levels,
                intensity: .65,
                luminanceThreshold: .85,
                luminanceSmoothing: .18,
                radius: .64,
                mipmapBlur: true
            });
            const pass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EffectPass"](camera, bloom, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToneMappingEffect"]({
                mode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToneMappingMode"].AGX
            }));
            pass.initialize(gl, false, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HalfFloatType"]);
            effects.current = pass;
            return ({
                "SceneOutput.useLayoutEffect": ()=>pass.dispose()
            })["SceneOutput.useLayoutEffect"];
        }
    }["SceneOutput.useLayoutEffect"], [
        gl,
        camera,
        levels
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "SceneOutput.useLayoutEffect": ()=>{
            effects.current.setSize(width, height);
            effects.current.renderToScreen = !upscale;
        }
    }["SceneOutput.useLayoutEffect"], [
        width,
        height,
        levels,
        upscale,
        camera,
        gl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "SceneOutput.useLayoutEffect": ()=>{
            if (!upscale) return;
            const quad = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FullScreenQuad"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                uniforms: {
                    source: {
                        value: mapped.texture
                    }
                },
                vertexShader: 'varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
                fragmentShader: upscaleShader,
                depthTest: false,
                depthWrite: false
            }));
            output.current = quad;
            return ({
                "SceneOutput.useLayoutEffect": ()=>{
                    quad.material.dispose();
                    quad.dispose();
                }
            })["SceneOutput.useLayoutEffect"];
        }
    }["SceneOutput.useLayoutEffect"], [
        mapped,
        upscale
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "SceneOutput.useFrame": ({ scene }, dt)=>{
            gl.setRenderTarget(input);
            gl.render(scene, camera);
            effects.current.render(gl, input, mapped, dt);
            if (upscale) {
                gl.setRenderTarget(null);
                output.current.render(gl);
            }
        }
    }["SceneOutput.useFrame"], 1);
    return null;
}
_s(SceneOutput, "yAra7zmW670jL05eimvHCtgM9hI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = SceneOutput;
var _c;
__turbopack_context__.k.register(_c, "SceneOutput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/Stage.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Stage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$useSun$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/useSun.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$solar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/solar.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Robot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/Robot.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/CameraRig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Fbo.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Texture.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$SceneOutput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/SceneOutput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$atmosphere$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/atmosphere.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/graphics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$stars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/stars.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/ocean.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
;
const clickStrength = 2.5;
const water = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Plane"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0), 0);
const meteorInterval = 10;
function FirstFrame({ onReady }) {
    _s();
    const reported = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Run after the final output pass (priority 1).
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "FirstFrame.useFrame": ()=>{
            if (reported.current) return;
            reported.current = true;
            document.fonts.ready.then(onReady);
        }
    }["FirstFrame.useFrame"], 2);
    return null;
}
_s(FirstFrame, "DMsNp2fD1yBI3ZjttCx8CKIjwB8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = FirstFrame;
function FrameMonitor({ level, onLevel }) {
    _s1();
    const monitor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFrameMonitor"], []);
    const { size, frameloop } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FrameMonitor.useEffect": ()=>{
            monitor.reset();
            document.addEventListener('visibilitychange', monitor.reset);
            return ({
                "FrameMonitor.useEffect": ()=>document.removeEventListener('visibilitychange', monitor.reset)
            })["FrameMonitor.useEffect"];
        }
    }["FrameMonitor.useEffect"], [
        monitor,
        size,
        frameloop,
        level
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "FrameMonitor.useFrame": (_, dt)=>{
            if (frameloop !== 'always' || document.hidden) return;
            const next = monitor.sample(dt, level);
            if (next !== level) onLevel(next);
        }
    }["FrameMonitor.useFrame"]);
    return null;
}
_s1(FrameMonitor, "6oy+0Hk6oNqepf88qYRVSsjLA8g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = FrameMonitor;
function Environment({ onReady, position, level, onLevel, upscale }) {
    _s2();
    const quality = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profiles"][level];
    const { gl, camera, setFrameloop, invalidate, size, viewport } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const ratio = viewport.dpr * (upscale ? quality.scale / 100 : 1);
    const width = Math.max(2, Math.floor(size.width * ratio));
    const height = Math.max(2, Math.floor(size.height * ratio));
    // Keep the camera and assets mounted, but stop rendering once the slide
    // has carried the entire canvas outside the viewport.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Environment.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "Environment.useEffect": ([entry])=>{
                    setFrameloop(entry.intersectionRatio > 0 ? 'always' : 'demand');
                    if (entry.intersectionRatio > 0) invalidate();
                }
            }["Environment.useEffect"], {
                threshold: .001
            });
            observer.observe(gl.domElement);
            return ({
                "Environment.useEffect": ()=>observer.disconnect()
            })["Environment.useEffect"];
        }
    }["Environment.useEffect"], [
        gl,
        setFrameloop,
        invalidate
    ]);
    const { sun, atmosphere } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$atmosphere$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAtmosphere"])(position);
    const reflection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(quality.reflection, quality.reflection * 4 / 7, {
        generateMipmaps: true,
        minFilter: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinearMipmapLinearFilter"]
    });
    const history = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(width, height, {
        depthBuffer: false
    });
    const sample = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(width, height, {
        depthBuffer: false
    });
    // NASA SVS, Moon Phase and Libration 2024, frame 0594 (https://svs.gsfc.nasa.gov/5187/)
    const moon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTexture"])((__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || '') + '/moon.jpg');
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const nextMeteor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const uniforms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Environment.useMemo[uniforms]": ()=>({
                sun: {
                    value: sun
                },
                atmosphere: {
                    value: atmosphere
                },
                waveCount: {
                    value: 17
                },
                robot: {
                    value: history.texture
                },
                robotScale: {
                    value: 1
                },
                reflection: {
                    value: reflection.texture
                },
                sky: {
                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$stars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeSky"])()
                },
                moon: {
                    value: moon
                },
                time: {
                    value: 0
                },
                meteorStart: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
                },
                meteorEnd: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
                },
                meteorProgress: {
                    value: 1
                },
                drops: {
                    value: Array.from({
                        length: 12
                    }, {
                        "Environment.useMemo[uniforms]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](0, 0, -10, 0)
                    }["Environment.useMemo[uniforms]"])
                },
                aspect: {
                    value: 1
                }
            })
    }["Environment.useMemo[uniforms]"], [
        moon,
        sun,
        atmosphere,
        reflection,
        history
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Environment.useFrame": ({ size }, dt)=>{
            const u = material.current.uniforms;
            u.waveCount.value = quality.waves;
            u.time.value += Math.min(dt, .1);
            u.aspect.value = size.width / size.height;
            u.robotScale.value = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Robot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["robotSize"] * (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["framing"])(u.aspect.value);
            const now = u.time.value;
            u.meteorProgress.value += Math.min(dt, .1) / duration.current;
            if (!nextMeteor.current) nextMeteor.current = now + meteorInterval * (.22 + Math.random() * .4);
            if (now < nextMeteor.current) return;
            nextMeteor.current = now + meteorInterval * (.57 + Math.random() * .86);
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            // Pick a short diagonal in the visible sky, then anchor it in world space.
            const sign = Math.random() < .5 ? -1 : 1;
            const x = (Math.random() - .5) * .8;
            const y = .68 + Math.random() * .19;
            const span = sign * Math.min(.92, (.58 + Math.random() * .36) / u.aspect.value);
            const start = u.meteorStart.value.set(x - span / 2, y, 0).unproject(camera).sub(camera.position).normalize();
            const end = u.meteorEnd.value.set(x + span / 2, y - (.16 + Math.random() * .18), 0).unproject(camera).sub(camera.position).normalize();
            if (end.y < .025 || start.y <= end.y) return;
            u.meteorProgress.value = 0;
            duration.current = .72 + Math.random() * .38;
        }
    }["Environment.useFrame"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Environment.useEffect": ()=>{
            const ray = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Raycaster"]();
            const hit = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            let last = -1, index = 0;
            const canvas = gl.domElement;
            function drop(x, y, strength) {
                const now = material.current.uniforms.time.value;
                const bounds = canvas.getBoundingClientRect();
                ray.setFromCamera(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](2 * (x - bounds.left) / bounds.width - 1, 1 - 2 * (y - bounds.top) / bounds.height), camera);
                if (!ray.ray.intersectPlane(water, hit) || hit.distanceTo(camera.position) > 90) return;
                material.current.uniforms.drops.value[index++ % 12].set(hit.x, hit.z, now, strength);
                last = now;
            }
            function disturb(e) {
                if (e.type === 'pointermove' && (e.buttons || material.current.uniforms.time.value - last < .085)) return;
                drop(e.clientX, e.clientY, e.type === "pointermove" ? 1 : clickStrength);
            }
            canvas.addEventListener('pointermove', disturb);
            canvas.addEventListener('pointerdown', disturb);
            return ({
                "Environment.useEffect": ()=>{
                    canvas.removeEventListener('pointermove', disturb);
                    canvas.removeEventListener('pointerdown', disturb);
                    uniforms.sky.value.dispose();
                }
            })["Environment.useEffect"];
        }
    }["Environment.useEffect"], [
        gl,
        camera,
        uniforms
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: null,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Robot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Robot"], {
                        sun,
                        reflection,
                        history,
                        sample,
                        atmosphere,
                        quality,
                        msaa: hardware.msaa
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 138,
                        columnNumber: 5
                    }, this),
                    onLevel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FrameMonitor, {
                        level: level,
                        onLevel: onLevel
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 139,
                        columnNumber: 17
                    }, this),
                    onReady && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FirstFrame, {
                        onReady: onReady
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 140,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 137,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                name: "water",
                frustumCulled: false,
                renderOrder: -1,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                        args: [
                            2,
                            2
                        ]
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 143,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("shaderMaterial", {
                        ref: material,
                        uniforms,
                        vertexShader: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vertexShader"],
                        fragmentShader: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ocean$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fragmentShader"],
                        depthWrite: false
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 144,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 142,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$SceneOutput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SceneOutput"], {
                width: width,
                height: height,
                levels: quality.bloom,
                upscale: upscale
            }, void 0, false, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 146,
                columnNumber: 3
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/Stage.tsx",
        lineNumber: 136,
        columnNumber: 10
    }, this);
}
_s2(Environment, "KmHPPfm/1tA3dEZrL/ql4NPVY4c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$atmosphere$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAtmosphere"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTexture"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = Environment;
// Stage is client-only. Probe before mounting Canvas because Three throws
// during renderer construction when the browser disables WebGL.
function probeGraphics() {
    const context = document.createElement('canvas').getContext('webgl2', {
        antialias: false,
        alpha: false
    });
    if (!context) return null;
    const supported = !!context.getExtension('EXT_color_buffer_float');
    const textureSize = context.getParameter(context.MAX_TEXTURE_SIZE);
    const samples = context.getInternalformatParameter(context.RENDERBUFFER, context.RGBA16F, context.SAMPLES);
    const msaa = samples?.some((n)=>n >= 2) ?? false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return supported ? {
        textureSize,
        msaa
    } : null;
}
const hardware = probeGraphics();
function fullDpr() {
    return Math.max(1, Math.min(1.6, window.devicePixelRatio || 1));
}
function initialQuality() {
    if (!hardware) return 0;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startingLevel"])({
        cores: navigator.hardwareConcurrency,
        memory: navigator.deviceMemory,
        textureSize: hardware.textureSize,
        pixels: window.innerWidth * window.innerHeight * fullDpr() ** 2
    });
}
function ScenePreview({ onReady, position }) {
    const phase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$solar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["previewPhase"])(position) % 4;
    const index = Math.floor(phase);
    const frames = [
        0,
        1,
        2,
        3
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scene-preview absolute inset-0 overflow-hidden",
        role: "img",
        "aria-label": "Robot over water. Interactive 3D requires WebGL 2.",
        children: frames.map((frame, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                alt: "",
                draggable: false,
                src: `${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_BASE_PATH || ''}/scene-${frame}.webp`,
                onLoad: i === 0 ? onReady : undefined,
                onError: i === 0 ? onReady : undefined,
                style: {
                    opacity: i === index ? 1 : i === (index + 1) % frames.length ? phase - index : 0,
                    zIndex: i === index ? 0 : 1
                }
            }, i, false, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 184,
                columnNumber: 28
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/Stage.tsx",
        lineNumber: 182,
        columnNumber: 10
    }, this);
}
_c3 = ScenePreview;
function Scene({ locked, onReady, position, level, onLevel, upscale }) {
    _s3();
    const [dpr, setDpr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(fullDpr);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene.useEffect": ()=>{
            const update = {
                "Scene.useEffect.update": ()=>setDpr(fullDpr())
            }["Scene.useEffect.update"];
            window.addEventListener('resize', update);
            return ({
                "Scene.useEffect": ()=>window.removeEventListener('resize', update)
            })["Scene.useEffect"];
        }
    }["Scene.useEffect"], []);
    const quality = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profiles"][level];
    if (!hardware) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScenePreview, {
        onReady: onReady,
        position: position
    }, void 0, false, {
        fileName: "[project]/app/Stage.tsx",
        lineNumber: 200,
        columnNumber: 24
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
        flat: true,
        shadows: "percentage",
        dpr: upscale ? dpr : dpr * quality.scale / 100,
        gl: {
            antialias: false,
            alpha: false,
            toneMappingExposure: 1.18
        },
        camera: {
            position: [
                0,
                .82,
                6
            ],
            fov: 48,
            near: .05,
            far: 500
        },
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
            fileName: "[project]/app/Stage.tsx",
            lineNumber: 202,
            columnNumber: 69
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CameraRig"], {
                locked: locked
            }, void 0, false, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 203,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Environment, {
                onReady,
                position,
                level,
                onLevel,
                upscale
            }, void 0, false, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 204,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/Stage.tsx",
        lineNumber: 201,
        columnNumber: 10
    }, this);
}
_s3(Scene, "eUmrn4Cdju6f3H7YWVvF8n7IfFw=");
_c4 = Scene;
function Stage({ locked, onReady, clockOpen, onCloseClock }) {
    _s4();
    const [autoLevel, setAutoLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialQuality);
    const [manualLevel, setManualLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const level = manualLevel ?? autoLevel;
    const [upscaling, setUpscaling] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const upscale = upscaling && __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profiles"][level].scale < 100;
    const [override, setOverride] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { position, localMinutes } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$useSun$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSun"])(override);
    const minutes = override ?? localMinutes;
    const time = [
        Math.floor(minutes / 60),
        minutes % 60
    ].map((n)=>String(n).padStart(2, '0')).join(':');
    function close() {
        setOverride(null);
        onCloseClock();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Scene, {
                upscale: upscale,
                level: level,
                onLevel: manualLevel === null ? setAutoLevel : undefined,
                locked: locked,
                onReady: onReady,
                position: position
            }, void 0, false, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 227,
                columnNumber: 5
            }, this),
            clockOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scene-clock",
                role: "group",
                "aria-label": "Scene settings",
                onKeyDown: (event)=>{
                    if (event.key === 'Escape') close();
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "scene-time",
                        children: "Time of day"
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 231,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                        htmlFor: "scene-time",
                        children: time
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 232,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "clock-live",
                        "aria-pressed": override === null,
                        onClick: ()=>setOverride(null),
                        children: "Live"
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 233,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Close and restore live time",
                        onClick: close,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 16 16",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M3 3l10 10M13 3L3 13",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/app/Stage.tsx",
                                lineNumber: 237,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/Stage.tsx",
                            lineNumber: 236,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 235,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "scene-time",
                        type: "range",
                        min: 0,
                        max: 1439,
                        value: minutes,
                        "aria-valuetext": time,
                        onChange: (event)=>setOverride(event.currentTarget.valueAsNumber)
                    }, void 0, false, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 240,
                        columnNumber: 7
                    }, this),
                    hardware && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scene-graphics",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "scene-quality",
                                children: "Graphics"
                            }, void 0, false, {
                                fileName: "[project]/app/Stage.tsx",
                                lineNumber: 243,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "scene-upscaling",
                                children: "Upscaling"
                            }, void 0, false, {
                                fileName: "[project]/app/Stage.tsx",
                                lineNumber: 244,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "scene-quality",
                                value: manualLevel ?? 'auto',
                                onChange: (event)=>{
                                    const value = event.currentTarget.value;
                                    setManualLevel(value === 'auto' ? null : Number(value));
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "auto",
                                        children: [
                                            "Auto · ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profiles"][autoLevel].scale,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/Stage.tsx",
                                        lineNumber: 250,
                                        columnNumber: 11
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$graphics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profiles"].map(({ scale }, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: index,
                                            children: [
                                                scale,
                                                "%"
                                            ]
                                        }, scale, true, {
                                            fileName: "[project]/app/Stage.tsx",
                                            lineNumber: 252,
                                            columnNumber: 13
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/Stage.tsx",
                                lineNumber: 245,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "scene-upscaling",
                                value: upscaling ? 'auto' : 'off',
                                onChange: (event)=>setUpscaling(event.currentTarget.value === 'auto'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "auto",
                                        children: "Auto · Cubic"
                                    }, void 0, false, {
                                        fileName: "[project]/app/Stage.tsx",
                                        lineNumber: 257,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "off",
                                        children: "Off · Linear"
                                    }, void 0, false, {
                                        fileName: "[project]/app/Stage.tsx",
                                        lineNumber: 258,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/Stage.tsx",
                                lineNumber: 255,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/Stage.tsx",
                        lineNumber: 242,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Stage.tsx",
                lineNumber: 229,
                columnNumber: 19
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/Stage.tsx",
        lineNumber: 226,
        columnNumber: 10
    }, this);
}
_s4(Stage, "/NVruSIslRTExhmI7M0oGTQiajs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$useSun$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSun"]
    ];
});
_c5 = Stage;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "FirstFrame");
__turbopack_context__.k.register(_c1, "FrameMonitor");
__turbopack_context__.k.register(_c2, "Environment");
__turbopack_context__.k.register(_c3, "ScenePreview");
__turbopack_context__.k.register(_c4, "Scene");
__turbopack_context__.k.register(_c5, "Stage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/atmosphere.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAtmosphere",
    ()=>useAtmosphere
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Fbo.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/Pass.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
// Hillaire 2020, https://sebh.github.io/publications/egsr2020.pdf
// Three passes as in ArielOliveira/ProductionReadyAtmosphereRendering.
// Distances in km. Concentrate samples near the ground and the horizon.
const common = /* glsl */ `
varying vec2 coord;
const float earth = 6360.;
vec3 direction(float y){
  return vec3(sqrt(max(0.,1.-y*y)),y,0.);
}
float pathLength(vec3 origin,vec3 ray){
  float b=dot(origin,ray);
  float q=b*b-dot(origin,origin);
  float ground=q+earth*earth;
  if(b<0. && ground>=0.) return -b-sqrt(ground);
  return -b+sqrt(q+6460.*6460.);
}
vec3 medium(float h,out vec3 air,out float dust){
  air=vec3(.005802,.013558,.0331)*exp(-h/8.);
  dust=.003996*exp(-h/1.2);
  vec3 ozone=vec3(.00065,.001881,.000085)*max(0.,1.-abs(h-25.)/15.);
  return air+1.11*dust+ozone;
}
vec3 originAt(float v){
  return vec3(0.,earth+100.*v*v,0.);
}
`;
const transmission = /* glsl */ `
void main(){
  vec3 p=originAt(coord.y);
  vec3 ray=direction(coord.x*2.-1.);
  float stepSize=pathLength(p,ray)/48.;
  vec3 depth=vec3(0.);
  if(length(p+ray*stepSize*48.)<earth+1.) {
    gl_FragColor=vec4(0.);
    return;
  }
  for(int i=0;i<48;i++){
    vec3 air;
    float dust;
    depth+=medium(length(p+ray*(float(i)+.5)*stepSize)-earth,air,dust)*stepSize;
  }
  gl_FragColor=vec4(exp(-depth),1.);
}
`;
const scattering = /* glsl */ `
uniform sampler2D directLight;
#ifdef VIEW
uniform sampler2D indirectLight;
uniform vec3 sun;
#endif

vec3 integrate(vec3 origin,vec3 ray,vec3 light,out vec3 fraction){
  float mu=dot(ray,light);
  float rayleigh=.0596831*(1.+mu*mu);
  float mie=.0795775*.36/pow(1.64-1.6*mu,1.5);
  float distanceToEdge=pathLength(origin,ray);
  vec3 throughput=vec3(1.), radiance=vec3(0.);
  fraction=vec3(0.);
  for(int i=0;i<STEPS;i++){
    float a=float(i)/float(STEPS), b=float(i+1)/float(STEPS);
    float ds=(b*b-a*a)*distanceToEdge;
    vec3 p=origin+ray*(a*a*distanceToEdge+.5*ds);
    float h=max(0.,length(p)-earth);
    vec3 air;
    float dust;
    vec3 loss=medium(h,air,dust);
    vec3 attenuation=exp(-loss*ds);
    vec3 weight=throughput*(1.-attenuation)/max(loss,vec3(1e-9));
    vec2 st=vec2(.5+.5*dot(normalize(p),light),sqrt(h*.01));
    vec3 source=texture2D(directLight,st).rgb*(air*rayleigh+dust*mie);
    #ifdef VIEW
      source+=texture2D(indirectLight,st).rgb*(air+dust);
    #endif
    radiance+=source*weight;
    fraction+=(air+dust)*weight;
    throughput*=attenuation;
  }
  return radiance;
}
void main(){
  vec3 f;
  #ifdef VIEW
    float az=coord.x*3.14159265;
    float el=coord.y*coord.y*1.57079633;
    vec3 ray=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el));
    vec3 color=integrate(originAt(.01),ray,direction(sun.y),f);
  #else
    // Spherical average and geometric series for higher scattering orders.
    vec3 sum=vec3(0.), feedback=vec3(0.);
    for(int i=0;i<64;i++){
      float t=float(i)+.5;
      vec3 ray=direction(t/32.-1.);
      ray.xz=ray.x*vec2(cos(t*2.399963),sin(t*2.399963));
      sum+=integrate(originAt(coord.y),ray,direction(coord.x*2.-1.),f);
      feedback+=f;
    }
    vec3 color=sum/max(64.-feedback,vec3(.001));
  #endif
  gl_FragColor=vec4(color,1.);
}
`;
const vertical = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0);
function useAtmosphere(position) {
    _s();
    const gl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "useAtmosphere.useThree[gl]": (s)=>s.gl
    }["useAtmosphere.useThree[gl]"]);
    const direct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(256, 96, {
        depthBuffer: false
    });
    const indirect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(32, 32, {
        depthBuffer: false
    });
    const view = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"])(256, 128, {
        depthBuffer: false
    });
    const sun = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAtmosphere.useMemo[sun]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
    }["useAtmosphere.useMemo[sun]"], []);
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAtmosphere.useMemo[target]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
    }["useAtmosphere.useMemo[target]"], []);
    const passes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAtmosphere.useMemo[passes]": ()=>{
            function pass(source) {
                return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FullScreenQuad"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                    uniforms: {
                        directLight: {
                            value: direct.texture
                        },
                        indirectLight: {
                            value: indirect.texture
                        },
                        sun: {
                            value: sun
                        }
                    },
                    vertexShader: 'varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
                    fragmentShader: common + source,
                    depthTest: false,
                    depthWrite: false
                }));
            }
            return {
                transmittance: pass(transmission),
                multiple: pass('#define STEPS 20\n' + scattering),
                sky: pass('#define VIEW\n#define STEPS 36\n' + scattering),
                initialized: false
            };
        }
    }["useAtmosphere.useMemo[passes]"], [
        direct,
        indirect,
        sun
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAtmosphere.useEffect": ()=>{
            const canvas = gl.domElement;
            function reset() {
                passes.initialized = false;
            }
            canvas.addEventListener('webglcontextrestored', reset);
            return ({
                "useAtmosphere.useEffect": ()=>{
                    canvas.removeEventListener('webglcontextrestored', reset);
                    for (const quad of [
                        passes.transmittance,
                        passes.multiple,
                        passes.sky
                    ]){
                        quad.material.dispose();
                        quad.dispose();
                    }
                    reset();
                }
            })["useAtmosphere.useEffect"];
        }
    }["useAtmosphere.useEffect"], [
        gl,
        passes
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "useAtmosphere.useFrame": ({ size }, dt)=>{
            const az = Math.atan(.095 * Math.min(size.width / size.height, 1.8));
            // The camera initially faces east, with south to the right.
            const { east, up, north } = position;
            target.set(-north, up, -east).applyAxisAngle(vertical, -az);
            if (passes.initialized && sun.equals(target)) return;
            if (!passes.initialized || sun.dot(target) < 0 || sun.distanceToSquared(target) < 1e-8) sun.copy(target);
            else sun.lerp(target, 1 - Math.exp(-10 * dt)).normalize();
            const saved = gl.getRenderTarget();
            if (!passes.initialized) {
                gl.setRenderTarget(direct);
                passes.transmittance.render(gl);
                gl.setRenderTarget(indirect);
                passes.multiple.render(gl);
                passes.initialized = true;
            }
            gl.setRenderTarget(view);
            passes.sky.render(gl);
            gl.setRenderTarget(saved);
        }
    }["useAtmosphere.useFrame"], -3);
    return {
        sun,
        atmosphere: view.texture
    };
}
_s(useAtmosphere, "VxVKFPDjjzdgHEXRkTMvLwoEG3A=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Fbo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFBO"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/graphics.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// Scale is relative to the original canvas DPR. Keep the 2D interface native.
__turbopack_context__.s([
    "createFrameMonitor",
    ()=>createFrameMonitor,
    "profiles",
    ()=>profiles,
    "startingLevel",
    ()=>startingLevel
]);
const profiles = [
    {
        scale: 60,
        waves: 8,
        reflection: 448,
        shadow: 512,
        ao: 6,
        temporal: 5,
        bloom: 4
    },
    {
        scale: 70,
        waves: 10,
        reflection: 560,
        shadow: 512,
        ao: 6,
        temporal: 5,
        bloom: 5
    },
    {
        scale: 80,
        waves: 12,
        reflection: 672,
        shadow: 768,
        ao: 9,
        temporal: 5,
        bloom: 6
    },
    {
        scale: 90,
        waves: 15,
        reflection: 784,
        shadow: 1024,
        ao: 12,
        temporal: 7,
        bloom: 7
    },
    {
        scale: 100,
        waves: 17,
        reflection: 896,
        shadow: 1024,
        ao: 12,
        temporal: 9,
        bloom: 8
    }
];
function startingLevel({ cores, memory, textureSize, pixels }) {
    if (cores <= 2 || memory <= 2 || textureSize <= 4096) return 0;
    if (cores <= 4 || memory <= 4 || textureSize <= 8192) return pixels > 2e6 ? 1 : 2;
    if (pixels > 6e6) return 1;
    if (pixels > 3e6 || !cores) return 3;
    return 4;
}
function createFrameMonitor() {
    let elapsed = 0, frames = 0, slow = 0, fast = 0;
    let warmup = 1.5;
    let recovery = 6;
    function reset() {
        elapsed = frames = slow = fast = 0;
        warmup = 1.5;
    }
    return {
        reset,
        sample (seconds, level) {
            if (seconds <= 0) return level;
            if (warmup > 0) {
                warmup -= seconds;
                return level;
            }
            // A single main-thread stall should not decide a full measurement window.
            elapsed += Math.min(seconds, .1);
            frames++;
            if (elapsed < 1) return level;
            const fps = frames / elapsed;
            frames = elapsed = 0;
            slow = fps < 46 ? slow + 1 : 0;
            fast = fps >= 56 ? fast + 1 : 0;
            if (level > 0 && (slow >= 2 || fps < 30)) {
                reset();
                recovery = 12;
                return Math.max(0, level - (fps < 30 ? 2 : 1));
            }
            if (level < profiles.length - 1 && fast >= recovery) {
                reset();
                recovery = 6;
                return level + 1;
            }
            return level;
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/ocean.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fragmentShader",
    ()=>fragmentShader,
    "moonPosition",
    ()=>moonPosition,
    "robotYaw",
    ()=>robotYaw,
    "vertexShader",
    ()=>vertexShader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$waves$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/waves.ts [app-client] (ecmascript)");
;
const robotYaw = .54;
// The sunrise shifts with framing. Keep the moon and its light opposite it.
const dawnOffset = 0.095;
const moonAltitude = 0.245;
function moonPosition(aspect) {
    const azimuth = Math.atan(dawnOffset * Math.min(aspect, 1.8));
    return [
        -Math.sin(azimuth),
        Math.tan(moonAltitude),
        Math.cos(azimuth)
    ];
}
const vertexShader = /* glsl */ `
varying vec3 ray;
varying vec2 screen;
void main(){
  screen=uv;
  vec3 local = vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
  ray = local * mat3(viewMatrix);
  gl_Position = vec4(position.xy,1.,1.);
}`;
const fragmentShader = /* glsl */ `
varying vec3 ray;
varying vec2 screen;
uniform vec3 sun;
uniform sampler2D atmosphere, sky, moon, reflection, robot;
uniform float robotScale;
uniform float time, aspect;
uniform vec4 drops[12];
uniform vec3 meteorStart, meteorEnd;
uniform float meteorProgress;

float hash(vec2 p){
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$waves$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waves"]}
float bell(float x){return exp(-x*x);}

// Measure distance along and across the meteor's great-circle path.
vec3 meteor(float az, float elevation){
  float t=meteorProgress;
  if(t<0. || t>=1.) return vec3(0.);
  vec3 direction=vec3(sin(az)*cos(elevation),sin(elevation),-cos(az)*cos(elevation));
  vec3 head=normalize(mix(meteorStart,meteorEnd,t));
  if(dot(direction,head)<.92) return vec3(0.);
  vec3 axis=normalize(cross(meteorStart,meteorEnd));
  float behind=dot(direction,cross(head,axis));
  float across=abs(dot(direction,axis));
  float reach=min(.19,length(head-meteorStart));
  float taper=1.-smoothstep(0.,max(.001,reach),abs(behind));
  float trail=taper*taper*bell(min(behind,0.)/.0014);
  float core=bell(length(direction-head)/.0019);
  float glow=bell(length(direction-head)/.006);
  float light=trail*(.74*bell(across/.00094)+.10*bell(across/.0035));
  light+=.73*core+.13*glow;
  return vec3(.91,.96,1.)*light*smoothstep(0.,.16,t)*(1.-smoothstep(.52,1.,t));
}

vec3 stars(float az, float elevation, float blur){
  vec2 uv=vec2(az*.15915494,min(elevation/1.5708,.999));
  float veil=smoothstep(.025,.36,elevation);
  return meteor(az,elevation) + texture2D(sky,uv,blur).rgb*veil*(1.05+.016*sin(time*.8+uv.x*2457.+uv.y*643.));
}

// Tangent plane facing the observer, opposite the dawn azimuth.
vec2 moonOffset(vec3 direction, float center){
  vec3 horizon=vec3(-sin(center),0.,cos(center));
  vec3 right=vec3(-cos(center),0.,-sin(center));
  vec3 up=vec3(0.,1.,0.);
  float altitude=${moonAltitude};
  vec3 axis=horizon*cos(altitude)+up*sin(altitude);
  vec3 vertical=up*cos(altitude)-horizon*sin(altitude);
  if(dot(direction,axis)<=0.) return vec2(10.);
  return vec2(dot(direction,right),dot(direction,vertical))
       /max(.01,dot(direction,axis));
}

vec2 ripple(vec2 p){
  vec2 wave=vec2(0.);
  for(int i=0;i<12;i++){
    float age=time-drops[i].z;
    if(age<2. && age>=0.){
      float d=distance(p,drops[i].xy)-age*1.25;
      vec2 delta=p-drops[i].xy;
      wave+=drops[i].w*delta/max(length(delta),.001)*sin(d*25.)*bell(d*3.8)*exp(-age*1.6)*smoothstep(0.,.12,age);
    }
  }
  return wave;
}

vec3 daylight(vec3 ray, float width){
  float az=acos(clamp(dot(normalize(ray.xz),normalize(sun.xz)),-1.,1.));
  float el=asin(clamp(abs(ray.y),0.,1.));
  vec3 light=texture2D(atmosphere,vec2(az/3.14159265,sqrt(el/1.57079633))).rgb;
  vec3 disc=mix(vec3(1.,.32,.08),vec3(1.,.96,.84),smoothstep(.0,.28,sun.y));
  float d=distance(ray,sun);
  return sRGBTransferOETF(vec4(1.-exp(-light*7.),1.)).rgb
    +disc*2.*(1.-smoothstep(width*.85,width,d))*smoothstep(-.015,.01,sun.y);
}

// Ground coordinates in model metres, folded across the two chassis axes.
vec2 footprint(vec2 p){
  float a = ${robotYaw};
  return abs(mat2(cos(a),sin(a),-sin(a),cos(a))*p/robotScale);
}

void main(){
  vec3 dir=normalize(ray);
  float az=atan(dir.x,-dir.z);
  float h=asin(dir.y);
  float center=atan(${dawnOffset}*min(aspect,1.8));
  float night=1.-smoothstep(-.16,.015,sun.y);
  vec3 c=vec3(.012,.019,.047);
  vec3 silver=vec3(.75,.86,1.);
  float radius=.029;
  vec3 lunarRadiance=vec3(0.);
  if(h>=0.){
    c+=stars(az,h,-.45);
    vec2 offset=moonOffset(dir,center);
    float d=length(offset);
    float edge=max(.0001,fwidth(d));
    c+=silver*.067*bell(d/.19);
    if(d<radius+edge){
      // The 626px lunar disc is centered in a 730px square.
      vec3 surface=texture2D(moon,.5+offset*(313./730.)/radius).rgb;
      float mask=1.-smoothstep(radius-edge,radius+edge,d);
      // Feed linear HDR light to bloom after scene occlusion.
      float terrain=dot(surface,vec3(.2126,.7152,.0722));
      lunarRadiance=vec3(.94,.97,1.)*4.5*pow(terrain,3.2)*mask;
      c*=1.-mask;
    }
    c=c*night+daylight(dir,.017);
    lunarRadiance*=night;
  }else{
    // Intersect the view ray with the infinite water plane.
    vec2 p=cameraPosition.xz+dir.xz*cameraPosition.y/max(.0001,-dir.y);
    vec3 field=waveField(p,length(fwidth(p)));
    vec2 slope=field.xy+.048*ripple(p);
    vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 R=reflect(dir,N);
    float y=asin(clamp(abs(R.y),0.,1.));
    float bearing=atan(R.x,-R.z);
    float fresnel=.04+.96*pow(1.-clamp(dot(-dir,N),0.,1.),5.);

    // The entire light path bends with the same normal as the reflected stars.
    c=vec3(.012,.022,.046)*(1.+field.z*24.);
    float tilt=-dot(slope,dir.xz);
    float sheen=smoothstep(-.027,.036,tilt);
    c+=vec3(.041,.062,.092)*sheen*sheen;
    float elevation=y+.23*sin(min(y*3.5,1.57))*(1.-smoothstep(.55,1.57,y));
    c+=night*stars(bearing,elevation,-.3)*(.32+.32*fresnel);
    // Wave slopes spread the moon vertically into broken silver highlights.
    vec3 facet=normalize(vec3(-slope.x*4.,1.,-slope.y*7.));
    vec2 lunar=moonOffset(reflect(dir,facet),center);
    float glint=bell(length(lunar)/radius);
    float haze=bell(lunar.x/.115)*bell(lunar.y/.26);
    float glitter=bell(lunar.x/.275)*bell(lunar.y/.34)*pow(sheen,4.);
    c+=night*silver*(1.65*glint+.16*haze+.55*glitter)*(.38+.62*fresnel);
    c*=.42+.58*night;
    c+=daylight(R,.027)*(.31+.69*fresnel);
    vec2 local=footprint(p);
    // Each wheel is centered 168 mm longitudinally and 207 mm laterally.
    float wheel=length((local-vec2(.168,.207))/vec2(.048,.026));
    float chassis=length(max(local-vec2(.15,.125),0.));
    float contact=.42*bell(chassis/.085)+.58*bell(wheel);
    float spread=smoothstep(.005,.24,chassis);
    vec2 shift=vec2(slope.x/aspect,tilt)*mix(.18,1.35,spread);
    vec2 uv=screen+shift;
    // The mip chain contains premultiplied linear radiance. Keep contact
    // edges sharp and blur the image progressively along the reflected ray.
    vec4 bot=textureLod(reflection,vec2(uv.x,1.-uv.y),spread*(1.9+min(length(slope)*18.,1.)));
    vec3 reflected=sRGBTransferOETF(vec4(bot.rgb/max(bot.a,.001),1.)).rgb;
    c=mix(c,reflected*(.32+.46*fresnel),bot.a);
    c*=1.-contact;

    // Distant water fades into the same air as the sky above the horizon.
    float range=length(p-cameraPosition.xz);
    float fog=1.-exp(-.009*max(range-7.,0.));
    vec3 horizon=daylight(normalize(vec3(dir.x,.004,dir.z)),.001)+night*vec3(.017,.026,.057);
    c=mix(c,horizon,.72*fog);
  }
  // Low blue airglow keeps the horizon readable through the AgX toe.
  c+=night*vec3(.014,.023,.043)*bell(h/.18);
  c*=1.-.52*smoothstep(.78,1.33,aspect)*(1.-smoothstep(.0,.62,screen.x));
  c+=(hash(gl_FragCoord.xy)-.5)*.005;
  gl_FragColor=sRGBTransferEOTF(vec4(max(c,0.),1.));
  gl_FragColor.rgb+=lunarRadiance;
  vec4 body=texture2D(robot,screen);
  gl_FragColor.rgb=body.rgb+gl_FragColor.rgb*(1.-body.a);
  #include <colorspace_fragment>
}`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/robotPass.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createRobotPass",
    ()=>createRobotPass
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$n8ao$2f$dist$2f$N8AO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/n8ao/dist/N8AO.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/Pass.js [app-client] (ecmascript)");
;
;
;
// Start centered for orbiting, then integrate symmetric subpixel pairs at rest.
const offsets = [
    [
        0,
        0
    ],
    [
        -3,
        1
    ],
    [
        3,
        -1
    ],
    [
        -1,
        -3
    ],
    [
        1,
        3
    ],
    [
        -2,
        4
    ],
    [
        2,
        -4
    ],
    [
        -4,
        -2
    ],
    [
        4,
        2
    ]
];
function createRobotPass(scene, sample, history, quality, msaa) {
    const lens = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"]();
    const ao = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$n8ao$2f$dist$2f$N8AO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N8AOPass"](scene, lens, 2, 2);
    Object.assign(ao.configuration, {
        halfRes: true,
        aoSamples: quality.ao,
        denoiseSamples: quality.ao < 9 ? 4 : 6,
        denoiseRadius: 5,
        intensity: 1.15,
        distanceFalloff: .65,
        gammaCorrection: false,
        depthMips: false
    });
    // Keep coverage AA while moving, when there is no usable history.
    ao.beautyRenderTarget.samples = msaa && quality.scale >= 80 ? 2 : 0;
    const blend = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        uniforms: {
            frame: {
                value: sample.texture
            }
        },
        vertexShader: 'varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: 'varying vec2 coord; uniform sampler2D frame; void main(){gl_FragColor=texture2D(frame,coord);}',
        depthTest: false,
        depthWrite: false,
        transparent: true,
        blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CustomBlending"],
        blendSrc: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConstantAlphaFactor"],
        blendDst: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OneMinusConstantAlphaFactor"]
    });
    const average = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$Pass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FullScreenQuad"](blend);
    const previous = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Matrix4"](), view = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Matrix4"](), lastSun = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
    let count = 0, lastScale = 0;
    return {
        reset () {
            lastScale = 0;
        },
        render (gl, camera, sun, scale, updateReflection) {
            camera.updateMatrixWorld();
            view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
            const width = Math.floor(sample.width), height = Math.floor(sample.height);
            const resized = ao.width !== width || ao.height !== height;
            const lightingChanged = resized || scale !== lastScale || !lastSun.equals(sun);
            if (lightingChanged || !view.equals(previous)) count = 0;
            if (count === quality.temporal) return;
            const target = gl.getRenderTarget();
            const alpha = gl.getClearAlpha(), clear = gl.autoClear;
            try {
                gl.autoClear = true;
                gl.setClearAlpha(0);
                if (!count) {
                    if (resized) ao.setSize(width, height);
                    ao.configuration.aoRadius = .022 * scale;
                    updateReflection(lightingChanged);
                    previous.copy(view);
                    lastSun.copy(sun);
                    lastScale = scale;
                }
                // Only jitter the robot. The reflection and ocean always use the true view.
                lens.copy(camera, false);
                const [x, y] = offsets[count];
                lens.projectionMatrix.elements[8] += x / (4 * width);
                lens.projectionMatrix.elements[9] += y / (4 * height);
                lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert();
                ao.render(gl, sample);
                gl.setRenderTarget(history);
                gl.autoClear = false;
                blend.blendAlpha = 1 / ++count;
                average.render(gl);
            } finally{
                gl.autoClear = clear;
                gl.setClearAlpha(alpha);
                gl.setRenderTarget(target);
            }
        },
        dispose () {
            // N8AO 2.1 inherits an empty Pass.dispose(). Release its owned buffers.
            for (const resource of [
                ao.beautyRenderTarget,
                ao.writeTargetInternal,
                ao.readTargetInternal,
                ao.accumulationRenderTarget,
                ao.depthDownsampleTarget,
                ao.depthDownsampleQuad,
                ao.effectShaderQuad,
                ao.poissonBlurQuad,
                ao.accumulationQuad,
                ao.effectCompositerQuad,
                ao.bluenoise,
                blend,
                average
            ])resource?.dispose();
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/solar.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "localPlace",
    ()=>localPlace,
    "previewPhase",
    ()=>previewPhase,
    "solarPosition",
    ()=>solarPosition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$timezones$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/timezones.json.[json].cjs [app-client] (ecmascript)");
;
const rad = Math.PI / 180;
const day = 86400000;
function localPlace() {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const [latitude, longitude] = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$timezones$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"][zone] ?? [
        0,
        -new Date().getTimezoneOffset() / 4
    ];
    return {
        latitude,
        longitude
    };
}
function solarPosition(time, { latitude, longitude }) {
    const year = new Date(time).getUTCFullYear();
    const start = Date.UTC(year, 0);
    const g = 2 * Math.PI * (time - start - day / 2) / (Date.UTC(year + 1, 0) - start);
    const { sin, cos } = Math;
    const correction = 229.18 * (.000075 + .001868 * cos(g) - .032077 * sin(g) - .014615 * cos(2 * g) - .040849 * sin(2 * g));
    const dec = .006918 - .399912 * cos(g) + .070257 * sin(g) - .006758 * cos(2 * g) + .000907 * sin(2 * g) - .002697 * cos(3 * g) + .00148 * sin(3 * g);
    const hour = (time % day / 60000 + correction + 4 * longitude - 720) * rad / 4;
    const lat = latitude * rad;
    const east = -cos(dec) * sin(hour);
    const up = sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(hour);
    const north = cos(lat) * sin(dec) - sin(lat) * cos(dec) * cos(hour);
    return {
        east,
        up,
        north
    };
}
function previewPhase({ east, up }) {
    const blend = Math.min(1, Math.max(0, (up + .14) / .18));
    const light = Math.min(1, Math.max(0, (up - .04) / .28));
    if (up < .04) return east >= 0 ? 3 + blend : 3 - blend;
    return east >= 0 ? light : 2 - light;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/stars.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "makeSky",
    ()=>makeSky
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
function makeSky() {
    const canvas = document.createElement('canvas');
    const width = canvas.width = 8192;
    const height = canvas.height = width / 4;
    const ctx = canvas.getContext('2d');
    let seed = 41;
    const random = ()=>(seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    for(let i = 0; i < 9800; i++){
        // Uniform solid angle avoids a crowded zenith.
        const x = random() * width;
        const elevation = Math.asin(random());
        const y = height * (1 - elevation / (Math.PI / 2));
        const bright = random() ** 5;
        const radius = 1.65 + random() * 1.1 + 2.45 * bright;
        const intensity = .43 + random() * .42 + .65 * bright;
        const color = random() < .18 ? '255,250,242' : '244,248,255';
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1 / Math.max(.18, Math.cos(elevation)), 1);
        // Tight optical core with a faint skirt only for the brightest stars.
        const profile = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2);
        for (const [stop, weight] of [
            [
                0,
                1
            ],
            [
                .12,
                .85
            ],
            [
                .24,
                .38
            ],
            [
                .4,
                .055
            ],
            [
                .55,
                .014 * bright
            ],
            [
                1,
                0
            ]
        ]){
            profile.addColorStop(stop, `rgba(${color},${Math.min(1, weight * intensity)})`);
        }
        ctx.fillStyle = profile;
        ctx.fillRect(-2 * radius, -2 * radius, 4 * radius, 4 * radius);
        ctx.restore();
    }
    const map = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    map.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    return map;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/useSun.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSun",
    ()=>useSun
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$solar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/solar.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useSun(minutes) {
    _s();
    const [place, setPlace] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$solar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localPlace"]);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(Date.now);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSun.useEffect": ()=>{
            let active = true;
            // Only use coordinates if the visitor has already granted access.
            navigator.permissions?.query({
                name: 'geolocation'
            }).then({
                "useSun.useEffect": (permission)=>{
                    if (!active || permission.state !== 'granted') return;
                    navigator.geolocation?.getCurrentPosition({
                        "useSun.useEffect": ({ coords })=>{
                            if (active) setPlace({
                                latitude: coords.latitude,
                                longitude: coords.longitude
                            });
                        }
                    }["useSun.useEffect"], undefined, {
                        maximumAge: 3600000,
                        timeout: 5000
                    });
                }
            }["useSun.useEffect"]).catch({
                "useSun.useEffect": ()=>{}
            }["useSun.useEffect"]);
            const update = {
                "useSun.useEffect.update": ()=>setNow(Date.now())
            }["useSun.useEffect.update"];
            const timer = setInterval(update, 60000);
            document.addEventListener('visibilitychange', update);
            return ({
                "useSun.useEffect": ()=>{
                    active = false;
                    clearInterval(timer);
                    document.removeEventListener('visibilitychange', update);
                }
            })["useSun.useEffect"];
        }
    }["useSun.useEffect"], []);
    const date = new Date(now);
    if (minutes !== null) date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
    return {
        position: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$solar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["solarPosition"])(date.getTime(), place),
        localMinutes: date.getHours() * 60 + date.getMinutes()
    };
}
_s(useSun, "ri0TeMimIGCcOvbHMAPw8ab9ryU=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/app/waves.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// Adapted from the water shader by afl_ext (2017–2024).
// MIT License
// Copyright (c) 2017-2024 afl_ext
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
__turbopack_context__.s([
    "waves",
    ()=>waves
]);
const waves = /* glsl */ `
const float waveHeight = .034 * .27;
uniform int waveCount;
const float WAVE_SPEED = .32;

// Accumulate height and analytical slope together, including the displacement
// each octave applies to the next. Fade wavelengths smaller than a pixel.
vec3 waveField(vec2 p, float footprint) {
  vec2 gradient = vec2(0.);
  mat2 jacobian = mat2(1.);
  float height = 0., weight = 1., frequency = 3.4, speed = 2.;
  float phase = length(p)*.1;
  vec2 phaseGradient = .1*p/max(length(p),.001);
  for(int i=0; i<waveCount; i++){
    float angle = float(i)*1232.399963;
    vec2 d = vec2(sin(angle),cos(angle));
    float a = dot(d,p)*frequency + time*WAVE_SPEED*speed + phase;
    float wave = exp(sin(a)-1.);
    float slope = wave*cos(a);
    float curvature = wave*(cos(a)*cos(a)-sin(a));
    vec2 da = (d*jacobian)*frequency + phaseGradient;
    float w = weight*(1./(1.+.32*footprint*frequency));
    height += w*(wave-.466);
    gradient += w*slope*da;
    p -= d*slope*w*.065;
    jacobian -= outerProduct(d,da)*curvature*w*.065;
    weight *= .80;
    frequency *= 1.18;
    speed *= 1.07;
  }
  return vec3(gradient,height)*(waveHeight/4.887);
}
`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/app/Stage.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/Stage.tsx [app-client] (ecmascript)"));
}),"[project]/app/timezones.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"Africa/Abidjan\":[5.317,-4.033],\"Africa/Accra\":[5.55,-0.217],\"Africa/Addis_Ababa\":[9.033,38.7],\"Africa/Algiers\":[36.783,3.05],\"Africa/Asmara\":[15.333,38.883],\"Africa/Asmera\":[-1.283,36.817],\"Africa/Bamako\":[12.65,-8.0],\"Africa/Bangui\":[4.367,18.583],\"Africa/Banjul\":[13.467,-16.65],\"Africa/Bissau\":[11.85,-15.583],\"Africa/Blantyre\":[-15.783,35.0],\"Africa/Brazzaville\":[-4.267,15.283],\"Africa/Bujumbura\":[-3.383,29.367],\"Africa/Cairo\":[30.05,31.25],\"Africa/Casablanca\":[33.65,-7.583],\"Africa/Ceuta\":[35.883,-5.317],\"Africa/Conakry\":[9.517,-13.717],\"Africa/Dakar\":[14.667,-17.433],\"Africa/Dar_es_Salaam\":[-6.8,39.283],\"Africa/Djibouti\":[11.6,43.15],\"Africa/Douala\":[4.05,9.7],\"Africa/El_Aaiun\":[27.15,-13.2],\"Africa/Freetown\":[8.5,-13.25],\"Africa/Gaborone\":[-24.65,25.917],\"Africa/Harare\":[-17.833,31.05],\"Africa/Johannesburg\":[-26.25,28.0],\"Africa/Juba\":[4.85,31.617],\"Africa/Kampala\":[0.317,32.417],\"Africa/Khartoum\":[15.6,32.533],\"Africa/Kigali\":[-1.95,30.067],\"Africa/Kinshasa\":[-4.3,15.3],\"Africa/Lagos\":[6.45,3.4],\"Africa/Libreville\":[0.383,9.45],\"Africa/Lome\":[6.133,1.217],\"Africa/Luanda\":[-8.8,13.233],\"Africa/Lubumbashi\":[-11.667,27.467],\"Africa/Lusaka\":[-15.417,28.283],\"Africa/Malabo\":[3.75,8.783],\"Africa/Maputo\":[-25.967,32.583],\"Africa/Maseru\":[-29.467,27.5],\"Africa/Mbabane\":[-26.3,31.1],\"Africa/Mogadishu\":[2.067,45.367],\"Africa/Monrovia\":[6.3,-10.783],\"Africa/Nairobi\":[-1.283,36.817],\"Africa/Ndjamena\":[12.117,15.05],\"Africa/Niamey\":[13.517,2.117],\"Africa/Nouakchott\":[18.1,-15.95],\"Africa/Ouagadougou\":[12.367,-1.517],\"Africa/Porto-Novo\":[6.483,2.617],\"Africa/Sao_Tome\":[0.333,6.733],\"Africa/Timbuktu\":[5.317,-4.033],\"Africa/Tripoli\":[32.9,13.183],\"Africa/Tunis\":[36.8,10.183],\"Africa/Windhoek\":[-22.567,17.1],\"America/Adak\":[51.88,-176.658],\"America/Anchorage\":[61.218,-149.9],\"America/Anguilla\":[18.2,-63.067],\"America/Antigua\":[17.05,-61.8],\"America/Araguaina\":[-7.2,-48.2],\"America/Argentina/Buenos_Aires\":[-34.6,-58.45],\"America/Argentina/Catamarca\":[-28.467,-65.783],\"America/Argentina/ComodRivadavia\":[-28.467,-65.783],\"America/Argentina/Cordoba\":[-31.4,-64.183],\"America/Argentina/Jujuy\":[-24.183,-65.3],\"America/Argentina/La_Rioja\":[-29.433,-66.85],\"America/Argentina/Mendoza\":[-32.883,-68.817],\"America/Argentina/Rio_Gallegos\":[-51.633,-69.217],\"America/Argentina/Salta\":[-24.783,-65.417],\"America/Argentina/San_Juan\":[-31.533,-68.517],\"America/Argentina/San_Luis\":[-33.317,-66.35],\"America/Argentina/Tucuman\":[-26.817,-65.217],\"America/Argentina/Ushuaia\":[-54.8,-68.3],\"America/Aruba\":[12.5,-69.967],\"America/Asuncion\":[-25.267,-57.667],\"America/Atikokan\":[48.759,-91.622],\"America/Atka\":[51.88,-176.658],\"America/Bahia\":[-12.983,-38.517],\"America/Bahia_Banderas\":[20.8,-105.25],\"America/Barbados\":[13.1,-59.617],\"America/Belem\":[-1.45,-48.483],\"America/Belize\":[17.5,-88.2],\"America/Blanc-Sablon\":[51.417,-57.117],\"America/Boa_Vista\":[2.817,-60.667],\"America/Bogota\":[4.6,-74.083],\"America/Boise\":[43.614,-116.203],\"America/Buenos_Aires\":[-34.6,-58.45],\"America/Cambridge_Bay\":[69.114,-105.053],\"America/Campo_Grande\":[-20.45,-54.617],\"America/Cancun\":[21.083,-86.767],\"America/Caracas\":[10.5,-66.933],\"America/Catamarca\":[-28.467,-65.783],\"America/Cayenne\":[4.933,-52.333],\"America/Cayman\":[19.3,-81.383],\"America/Chicago\":[41.85,-87.65],\"America/Chihuahua\":[28.633,-106.083],\"America/Ciudad_Juarez\":[31.733,-106.483],\"America/Coral_Harbour\":[8.967,-79.533],\"America/Cordoba\":[-31.4,-64.183],\"America/Costa_Rica\":[9.933,-84.083],\"America/Coyhaique\":[-45.567,-72.067],\"America/Creston\":[49.1,-116.517],\"America/Cuiaba\":[-15.583,-56.083],\"America/Curacao\":[12.183,-69.0],\"America/Danmarkshavn\":[76.767,-18.667],\"America/Dawson\":[64.067,-139.417],\"America/Dawson_Creek\":[55.767,-120.233],\"America/Denver\":[39.739,-104.984],\"America/Detroit\":[42.331,-83.046],\"America/Dominica\":[15.3,-61.4],\"America/Edmonton\":[53.55,-113.467],\"America/Eirunepe\":[-6.667,-69.867],\"America/El_Salvador\":[13.7,-89.2],\"America/Ensenada\":[32.533,-117.017],\"America/Fort_Nelson\":[58.8,-122.7],\"America/Fort_Wayne\":[39.768,-86.158],\"America/Fortaleza\":[-3.717,-38.5],\"America/Glace_Bay\":[46.2,-59.95],\"America/Godthab\":[64.183,-51.733],\"America/Goose_Bay\":[53.333,-60.417],\"America/Grand_Turk\":[21.467,-71.133],\"America/Grenada\":[12.05,-61.75],\"America/Guadeloupe\":[16.233,-61.533],\"America/Guatemala\":[14.633,-90.517],\"America/Guayaquil\":[-2.167,-79.833],\"America/Guyana\":[6.8,-58.167],\"America/Halifax\":[44.65,-63.6],\"America/Havana\":[23.133,-82.367],\"America/Hermosillo\":[29.067,-110.967],\"America/Indiana/Indianapolis\":[39.768,-86.158],\"America/Indiana/Knox\":[41.296,-86.625],\"America/Indiana/Marengo\":[38.376,-86.345],\"America/Indiana/Petersburg\":[38.492,-87.279],\"America/Indiana/Tell_City\":[37.953,-86.761],\"America/Indiana/Vevay\":[38.748,-85.067],\"America/Indiana/Vincennes\":[38.677,-87.529],\"America/Indiana/Winamac\":[41.051,-86.603],\"America/Indianapolis\":[39.768,-86.158],\"America/Inuvik\":[68.35,-133.717],\"America/Iqaluit\":[63.733,-68.467],\"America/Jamaica\":[17.968,-76.793],\"America/Jujuy\":[-24.183,-65.3],\"America/Juneau\":[58.302,-134.42],\"America/Kentucky/Louisville\":[38.254,-85.759],\"America/Kentucky/Monticello\":[36.83,-84.849],\"America/Knox_IN\":[41.296,-86.625],\"America/Kralendijk\":[12.151,-68.277],\"America/La_Paz\":[-16.5,-68.15],\"America/Lima\":[-12.05,-77.05],\"America/Los_Angeles\":[34.052,-118.243],\"America/Louisville\":[38.254,-85.759],\"America/Lower_Princes\":[18.051,-63.047],\"America/Maceio\":[-9.667,-35.717],\"America/Managua\":[12.15,-86.283],\"America/Manaus\":[-3.133,-60.017],\"America/Marigot\":[18.067,-63.083],\"America/Martinique\":[14.6,-61.083],\"America/Matamoros\":[25.833,-97.5],\"America/Mazatlan\":[23.217,-106.417],\"America/Mendoza\":[-32.883,-68.817],\"America/Menominee\":[45.108,-87.614],\"America/Merida\":[20.967,-89.617],\"America/Metlakatla\":[55.127,-131.576],\"America/Mexico_City\":[19.4,-99.15],\"America/Miquelon\":[47.05,-56.333],\"America/Moncton\":[46.1,-64.783],\"America/Monterrey\":[25.667,-100.317],\"America/Montevideo\":[-34.909,-56.213],\"America/Montreal\":[43.65,-79.383],\"America/Montserrat\":[16.717,-62.217],\"America/Nassau\":[25.083,-77.35],\"America/New_York\":[40.714,-74.006],\"America/Nipigon\":[43.65,-79.383],\"America/Nome\":[64.501,-165.406],\"America/Noronha\":[-3.85,-32.417],\"America/North_Dakota/Beulah\":[47.264,-101.778],\"America/North_Dakota/Center\":[47.116,-101.299],\"America/North_Dakota/New_Salem\":[46.845,-101.411],\"America/Nuuk\":[64.183,-51.733],\"America/Ojinaga\":[29.567,-104.417],\"America/Panama\":[8.967,-79.533],\"America/Pangnirtung\":[63.733,-68.467],\"America/Paramaribo\":[5.833,-55.167],\"America/Phoenix\":[33.448,-112.073],\"America/Port-au-Prince\":[18.533,-72.333],\"America/Port_of_Spain\":[10.65,-61.517],\"America/Porto_Acre\":[-9.967,-67.8],\"America/Porto_Velho\":[-8.767,-63.9],\"America/Puerto_Rico\":[18.468,-66.106],\"America/Punta_Arenas\":[-53.15,-70.917],\"America/Rainy_River\":[49.883,-97.15],\"America/Rankin_Inlet\":[62.817,-92.083],\"America/Recife\":[-8.05,-34.9],\"America/Regina\":[50.4,-104.65],\"America/Resolute\":[74.696,-94.829],\"America/Rio_Branco\":[-9.967,-67.8],\"America/Rosario\":[-31.4,-64.183],\"America/Santa_Isabel\":[32.533,-117.017],\"America/Santarem\":[-2.433,-54.867],\"America/Santiago\":[-33.45,-70.667],\"America/Santo_Domingo\":[18.467,-69.9],\"America/Sao_Paulo\":[-23.533,-46.617],\"America/Scoresbysund\":[70.483,-21.967],\"America/Shiprock\":[39.739,-104.984],\"America/Sitka\":[57.176,-135.302],\"America/St_Barthelemy\":[17.883,-62.85],\"America/St_Johns\":[47.567,-52.717],\"America/St_Kitts\":[17.3,-62.717],\"America/St_Lucia\":[14.017,-61.0],\"America/St_Thomas\":[18.35,-64.933],\"America/St_Vincent\":[13.15,-61.233],\"America/Swift_Current\":[50.283,-107.833],\"America/Tegucigalpa\":[14.1,-87.217],\"America/Thule\":[76.567,-68.783],\"America/Thunder_Bay\":[43.65,-79.383],\"America/Tijuana\":[32.533,-117.017],\"America/Toronto\":[43.65,-79.383],\"America/Tortola\":[18.45,-64.617],\"America/Vancouver\":[49.267,-123.117],\"America/Virgin\":[18.468,-66.106],\"America/Whitehorse\":[60.717,-135.05],\"America/Winnipeg\":[49.883,-97.15],\"America/Yakutat\":[59.547,-139.727],\"America/Yellowknife\":[53.55,-113.467],\"Antarctica/Casey\":[-66.283,110.517],\"Antarctica/Davis\":[-68.583,77.967],\"Antarctica/DumontDUrville\":[-66.667,140.017],\"Antarctica/Macquarie\":[-54.5,158.95],\"Antarctica/Mawson\":[-67.6,62.883],\"Antarctica/McMurdo\":[-77.833,166.6],\"Antarctica/Palmer\":[-64.8,-64.1],\"Antarctica/Rothera\":[-67.567,-68.133],\"Antarctica/South_Pole\":[-36.867,174.767],\"Antarctica/Syowa\":[-69.006,39.59],\"Antarctica/Troll\":[-72.011,2.535],\"Antarctica/Vostok\":[-78.4,106.9],\"Arctic/Longyearbyen\":[78.0,16.0],\"Asia/Aden\":[12.75,45.2],\"Asia/Almaty\":[43.25,76.95],\"Asia/Amman\":[31.95,35.933],\"Asia/Anadyr\":[64.75,177.483],\"Asia/Aqtau\":[44.517,50.267],\"Asia/Aqtobe\":[50.283,57.167],\"Asia/Ashgabat\":[37.95,58.383],\"Asia/Ashkhabad\":[37.95,58.383],\"Asia/Atyrau\":[47.117,51.933],\"Asia/Baghdad\":[33.35,44.417],\"Asia/Bahrain\":[26.383,50.583],\"Asia/Baku\":[40.383,49.85],\"Asia/Bangkok\":[13.75,100.517],\"Asia/Barnaul\":[53.367,83.75],\"Asia/Beirut\":[33.883,35.5],\"Asia/Bishkek\":[42.9,74.6],\"Asia/Brunei\":[4.933,114.917],\"Asia/Calcutta\":[22.533,88.367],\"Asia/Chita\":[52.05,113.467],\"Asia/Choibalsan\":[47.917,106.883],\"Asia/Chongqing\":[31.233,121.467],\"Asia/Chungking\":[31.233,121.467],\"Asia/Colombo\":[6.933,79.85],\"Asia/Dacca\":[23.717,90.417],\"Asia/Damascus\":[33.5,36.3],\"Asia/Dhaka\":[23.717,90.417],\"Asia/Dili\":[-8.55,125.583],\"Asia/Dubai\":[25.3,55.3],\"Asia/Dushanbe\":[38.583,68.8],\"Asia/Famagusta\":[35.117,33.95],\"Asia/Gaza\":[31.5,34.467],\"Asia/Harbin\":[31.233,121.467],\"Asia/Hebron\":[31.533,35.095],\"Asia/Ho_Chi_Minh\":[10.75,106.667],\"Asia/Hong_Kong\":[22.283,114.15],\"Asia/Hovd\":[48.017,91.65],\"Asia/Irkutsk\":[52.267,104.333],\"Asia/Istanbul\":[41.017,28.967],\"Asia/Jakarta\":[-6.167,106.8],\"Asia/Jayapura\":[-2.533,140.7],\"Asia/Jerusalem\":[31.781,35.224],\"Asia/Kabul\":[34.517,69.2],\"Asia/Kamchatka\":[53.017,158.65],\"Asia/Karachi\":[24.867,67.05],\"Asia/Kashgar\":[43.8,87.583],\"Asia/Kathmandu\":[27.717,85.317],\"Asia/Katmandu\":[27.717,85.317],\"Asia/Khandyga\":[62.656,135.554],\"Asia/Kolkata\":[22.533,88.367],\"Asia/Krasnoyarsk\":[56.017,92.833],\"Asia/Kuala_Lumpur\":[3.167,101.7],\"Asia/Kuching\":[1.55,110.333],\"Asia/Kuwait\":[29.333,47.983],\"Asia/Macao\":[22.197,113.542],\"Asia/Macau\":[22.197,113.542],\"Asia/Magadan\":[59.567,150.8],\"Asia/Makassar\":[-5.117,119.4],\"Asia/Manila\":[14.587,120.968],\"Asia/Muscat\":[23.6,58.583],\"Asia/Nicosia\":[35.167,33.367],\"Asia/Novokuznetsk\":[53.75,87.117],\"Asia/Novosibirsk\":[55.033,82.917],\"Asia/Omsk\":[55.0,73.4],\"Asia/Oral\":[51.217,51.35],\"Asia/Phnom_Penh\":[11.55,104.917],\"Asia/Pontianak\":[-0.033,109.333],\"Asia/Pyongyang\":[39.017,125.75],\"Asia/Qatar\":[25.283,51.533],\"Asia/Qostanay\":[53.2,63.617],\"Asia/Qyzylorda\":[44.8,65.467],\"Asia/Rangoon\":[16.783,96.167],\"Asia/Riyadh\":[24.633,46.717],\"Asia/Saigon\":[10.75,106.667],\"Asia/Sakhalin\":[46.967,142.7],\"Asia/Samarkand\":[39.667,66.8],\"Asia/Seoul\":[37.55,126.967],\"Asia/Shanghai\":[31.233,121.467],\"Asia/Singapore\":[1.283,103.85],\"Asia/Srednekolymsk\":[67.467,153.717],\"Asia/Taipei\":[25.05,121.5],\"Asia/Tashkent\":[41.333,69.3],\"Asia/Tbilisi\":[41.717,44.817],\"Asia/Tehran\":[35.667,51.433],\"Asia/Tel_Aviv\":[31.781,35.224],\"Asia/Thimbu\":[27.467,89.65],\"Asia/Thimphu\":[27.467,89.65],\"Asia/Tokyo\":[35.654,139.745],\"Asia/Tomsk\":[56.5,84.967],\"Asia/Ujung_Pandang\":[-5.117,119.4],\"Asia/Ulaanbaatar\":[47.917,106.883],\"Asia/Ulan_Bator\":[47.917,106.883],\"Asia/Urumqi\":[43.8,87.583],\"Asia/Ust-Nera\":[64.56,143.227],\"Asia/Vientiane\":[17.967,102.6],\"Asia/Vladivostok\":[43.167,131.933],\"Asia/Yakutsk\":[62.0,129.667],\"Asia/Yangon\":[16.783,96.167],\"Asia/Yekaterinburg\":[56.85,60.6],\"Asia/Yerevan\":[40.183,44.5],\"Atlantic/Azores\":[37.733,-25.667],\"Atlantic/Bermuda\":[32.283,-64.767],\"Atlantic/Canary\":[28.1,-15.4],\"Atlantic/Cape_Verde\":[14.917,-23.517],\"Atlantic/Faeroe\":[62.017,-6.767],\"Atlantic/Faroe\":[62.017,-6.767],\"Atlantic/Jan_Mayen\":[52.5,13.367],\"Atlantic/Madeira\":[32.633,-16.9],\"Atlantic/Reykjavik\":[64.15,-21.85],\"Atlantic/South_Georgia\":[-54.267,-36.533],\"Atlantic/St_Helena\":[-15.917,-5.7],\"Atlantic/Stanley\":[-51.7,-57.85],\"Australia/ACT\":[-33.867,151.217],\"Australia/Adelaide\":[-34.917,138.583],\"Australia/Brisbane\":[-27.467,153.033],\"Australia/Broken_Hill\":[-31.95,141.45],\"Australia/Canberra\":[-33.867,151.217],\"Australia/Currie\":[-42.883,147.317],\"Australia/Darwin\":[-12.467,130.833],\"Australia/Eucla\":[-31.717,128.867],\"Australia/Hobart\":[-42.883,147.317],\"Australia/LHI\":[-31.55,159.083],\"Australia/Lindeman\":[-20.267,149.0],\"Australia/Lord_Howe\":[-31.55,159.083],\"Australia/Melbourne\":[-37.817,144.967],\"Australia/NSW\":[-33.867,151.217],\"Australia/North\":[-12.467,130.833],\"Australia/Perth\":[-31.95,115.85],\"Australia/Queensland\":[-27.467,153.033],\"Australia/South\":[-34.917,138.583],\"Australia/Sydney\":[-33.867,151.217],\"Australia/Tasmania\":[-42.883,147.317],\"Australia/Victoria\":[-37.817,144.967],\"Australia/West\":[-31.95,115.85],\"Australia/Yancowinna\":[-31.95,141.45],\"Brazil/Acre\":[-9.967,-67.8],\"Brazil/DeNoronha\":[-3.85,-32.417],\"Brazil/East\":[-23.533,-46.617],\"Brazil/West\":[-3.133,-60.017],\"Canada/Atlantic\":[44.65,-63.6],\"Canada/Central\":[49.883,-97.15],\"Canada/Eastern\":[43.65,-79.383],\"Canada/Mountain\":[53.55,-113.467],\"Canada/Newfoundland\":[47.567,-52.717],\"Canada/Pacific\":[49.267,-123.117],\"Canada/Saskatchewan\":[50.4,-104.65],\"Canada/Yukon\":[60.717,-135.05],\"Chile/Continental\":[-33.45,-70.667],\"Chile/EasterIsland\":[-27.15,-109.433],\"Europe/Amsterdam\":[52.367,4.9],\"Europe/Andorra\":[42.5,1.517],\"Europe/Astrakhan\":[46.35,48.05],\"Europe/Athens\":[37.967,23.717],\"Europe/Belfast\":[51.508,-0.125],\"Europe/Belgrade\":[44.833,20.5],\"Europe/Berlin\":[52.5,13.367],\"Europe/Bratislava\":[48.15,17.117],\"Europe/Brussels\":[50.833,4.333],\"Europe/Bucharest\":[44.433,26.1],\"Europe/Budapest\":[47.5,19.083],\"Europe/Busingen\":[47.7,8.683],\"Europe/Chisinau\":[47.0,28.833],\"Europe/Copenhagen\":[55.667,12.583],\"Europe/Dublin\":[53.333,-6.25],\"Europe/Gibraltar\":[36.133,-5.35],\"Europe/Guernsey\":[49.455,-2.536],\"Europe/Helsinki\":[60.167,24.967],\"Europe/Isle_of_Man\":[54.15,-4.467],\"Europe/Istanbul\":[41.017,28.967],\"Europe/Jersey\":[49.184,-2.107],\"Europe/Kaliningrad\":[54.717,20.5],\"Europe/Kiev\":[50.433,30.517],\"Europe/Kirov\":[58.6,49.65],\"Europe/Kyiv\":[50.433,30.517],\"Europe/Lisbon\":[38.717,-9.133],\"Europe/Ljubljana\":[46.05,14.517],\"Europe/London\":[51.508,-0.125],\"Europe/Luxembourg\":[49.6,6.15],\"Europe/Madrid\":[40.4,-3.683],\"Europe/Malta\":[35.9,14.517],\"Europe/Mariehamn\":[60.1,19.95],\"Europe/Minsk\":[53.9,27.567],\"Europe/Monaco\":[43.7,7.383],\"Europe/Moscow\":[55.756,37.618],\"Europe/Nicosia\":[35.167,33.367],\"Europe/Oslo\":[59.917,10.75],\"Europe/Paris\":[48.867,2.333],\"Europe/Podgorica\":[42.433,19.267],\"Europe/Prague\":[50.083,14.433],\"Europe/Riga\":[56.95,24.1],\"Europe/Rome\":[41.9,12.483],\"Europe/Samara\":[53.2,50.15],\"Europe/San_Marino\":[43.917,12.467],\"Europe/Sarajevo\":[43.867,18.417],\"Europe/Saratov\":[51.567,46.033],\"Europe/Simferopol\":[44.95,34.1],\"Europe/Skopje\":[41.983,21.433],\"Europe/Sofia\":[42.683,23.317],\"Europe/Stockholm\":[59.333,18.05],\"Europe/Tallinn\":[59.417,24.75],\"Europe/Tirane\":[41.333,19.833],\"Europe/Tiraspol\":[47.0,28.833],\"Europe/Ulyanovsk\":[54.333,48.4],\"Europe/Uzhgorod\":[50.433,30.517],\"Europe/Vaduz\":[47.15,9.517],\"Europe/Vatican\":[41.902,12.453],\"Europe/Vienna\":[48.217,16.333],\"Europe/Vilnius\":[54.683,25.317],\"Europe/Volgograd\":[48.733,44.417],\"Europe/Warsaw\":[52.25,21.0],\"Europe/Zagreb\":[45.8,15.967],\"Europe/Zaporozhye\":[50.433,30.517],\"Europe/Zurich\":[47.383,8.533],\"Indian/Antananarivo\":[-18.917,47.517],\"Indian/Chagos\":[-7.333,72.417],\"Indian/Christmas\":[-10.417,105.717],\"Indian/Cocos\":[-12.167,96.917],\"Indian/Comoro\":[-11.683,43.267],\"Indian/Kerguelen\":[-49.353,70.218],\"Indian/Mahe\":[-4.667,55.467],\"Indian/Maldives\":[4.167,73.5],\"Indian/Mauritius\":[-20.167,57.5],\"Indian/Mayotte\":[-12.783,45.233],\"Indian/Reunion\":[-20.867,55.467],\"Mexico/BajaNorte\":[32.533,-117.017],\"Mexico/BajaSur\":[23.217,-106.417],\"Mexico/General\":[19.4,-99.15],\"Pacific/Apia\":[-13.833,-171.733],\"Pacific/Auckland\":[-36.867,174.767],\"Pacific/Bougainville\":[-6.217,155.567],\"Pacific/Chatham\":[-43.95,-176.55],\"Pacific/Chuuk\":[7.417,151.783],\"Pacific/Easter\":[-27.15,-109.433],\"Pacific/Efate\":[-17.667,168.417],\"Pacific/Enderbury\":[-2.783,-171.717],\"Pacific/Fakaofo\":[-9.367,-171.233],\"Pacific/Fiji\":[-18.133,178.417],\"Pacific/Funafuti\":[-8.517,179.217],\"Pacific/Galapagos\":[-0.9,-89.6],\"Pacific/Gambier\":[-23.133,-134.95],\"Pacific/Guadalcanal\":[-9.533,160.2],\"Pacific/Guam\":[13.467,144.75],\"Pacific/Honolulu\":[21.307,-157.858],\"Pacific/Johnston\":[21.307,-157.858],\"Pacific/Kanton\":[-2.783,-171.717],\"Pacific/Kiritimati\":[1.867,-157.333],\"Pacific/Kosrae\":[5.317,162.983],\"Pacific/Kwajalein\":[9.083,167.333],\"Pacific/Majuro\":[7.15,171.2],\"Pacific/Marquesas\":[-9.0,-139.5],\"Pacific/Midway\":[28.217,-177.367],\"Pacific/Nauru\":[-0.517,166.917],\"Pacific/Niue\":[-19.017,-169.917],\"Pacific/Norfolk\":[-29.05,167.967],\"Pacific/Noumea\":[-22.267,166.45],\"Pacific/Pago_Pago\":[-14.267,-170.7],\"Pacific/Palau\":[7.333,134.483],\"Pacific/Pitcairn\":[-25.067,-130.083],\"Pacific/Pohnpei\":[6.967,158.217],\"Pacific/Ponape\":[-9.533,160.2],\"Pacific/Port_Moresby\":[-9.5,147.167],\"Pacific/Rarotonga\":[-21.233,-159.767],\"Pacific/Saipan\":[15.2,145.75],\"Pacific/Samoa\":[-14.267,-170.7],\"Pacific/Tahiti\":[-17.533,-149.567],\"Pacific/Tarawa\":[1.417,173.0],\"Pacific/Tongatapu\":[-21.133,-175.2],\"Pacific/Truk\":[-9.5,147.167],\"Pacific/Wake\":[19.283,166.617],\"Pacific/Wallis\":[-13.3,-176.167],\"Pacific/Yap\":[-9.5,147.167],\"US/Alaska\":[61.218,-149.9],\"US/Aleutian\":[51.88,-176.658],\"US/Arizona\":[33.448,-112.073],\"US/Central\":[41.85,-87.65],\"US/East-Indiana\":[39.768,-86.158],\"US/Eastern\":[40.714,-74.006],\"US/Hawaii\":[21.307,-157.858],\"US/Indiana-Starke\":[41.296,-86.625],\"US/Michigan\":[42.331,-83.046],\"US/Mountain\":[39.739,-104.984],\"US/Pacific\":[34.052,-118.243],\"US/Samoa\":[-14.267,-170.7]}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=app_0uq39ye4i_vli._.js.map