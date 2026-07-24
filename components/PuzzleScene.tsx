'use client';
import React, { useEffect, useRef } from 'react';

// @ts-nocheck
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { RGBShiftShader } from 'three/examples/jsm/shaders/RGBShiftShader.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import GUI from 'lil-gui';

/**
 * PuzzleScene — renders the puzzle-piece wireframe in the exact same premium
 * visual language as the original TorusScene: monochrome contour lines,
 * bottom halo light, cursor glow, staged bottom-up manifestation, selective
 * bloom + chromatic aberration.
 *
 * Geometry comes from /puzzle-lines.json — contour slices of the puzzle GLB
 * precomputed offline (positions are baked, no parametric vertex math).
 */
export default function PuzzleScene({
    shouldManifest = true,
    debug = false
}: {
    shouldManifest?: boolean,
    debug?: boolean
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let isDestroyed = false;
        let isCanvasVisible = true;
        let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
        let isFocused = true;
        let internalTime = 0;
        let isScrolling = false;
        let scrollIdleTimer: ReturnType<typeof setTimeout> | null = null;

        const isMobile = window.innerWidth <= 768 || navigator.hardwareConcurrency <= 4;
        const initDPR = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

        const getProportionalValues = (vw: number, vh: number) => {
            // Puzzle local half-extent is ~2.04 units (baked in JSON).
            const baseScale = 0.44;
            const baseAspect = 1920 / 1080;
            const currentAspect = vw / vh;

            const curDPR = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
            const logicalVw = vw * (curDPR / initDPR);
            const isCurrentlyNarrow = logicalVw <= 1024;

            let scale = baseScale;
            if (currentAspect < baseAspect) {
                scale = baseScale * Math.pow(currentAspect / baseAspect, 0.15);
            }
            const scaleRatio = scale / baseScale;

            return {
                scale,
                bloom: (isCurrentlyNarrow ? 0.04 : 0.09) * scaleRatio,
                radius: 0.0,
                shaderBloomMult: isCurrentlyNarrow ? 0.12 : 0.25,
                shaderCursorMult: isCurrentlyNarrow ? 0.5 : 1.0,
                lineColor: '#a8a8a8',
                targetOpacity: 1.0,
                modelY: isCurrentlyNarrow ? 0.05 : 0.15,
                bottomLightIntensity: isCurrentlyNarrow ? 0.87 : 1.7467,
                bottomLightRadius: isCurrentlyNarrow ? 1.5 : 2.1889,
                bottomBloomMult: isCurrentlyNarrow ? 0.12 : 0.25,
                flareRingOpacity: isCurrentlyNarrow ? 0.01 : 0.022,
                flareRing2Opacity: isCurrentlyNarrow ? 0.015 : 0.036,
                flareGlowOpacity: isCurrentlyNarrow ? 0.1 : 0.28,
                ambientGlow: isCurrentlyNarrow ? 1 : 1.0,
                light: 1.189 * scaleRatio,
                bloomThreshold: 0.25
            };
        };

        const initContainer = containerRef.current;
        const initW = initContainer ? initContainer.clientWidth : window.innerWidth;
        const initH = initContainer ? initContainer.clientHeight : window.innerHeight;
        const initialProps = getProportionalValues(initW, initH);

        const params = {
            lineColor: initialProps.lineColor,
            glowColor: '#1a49ff',
            glowColor2: '#84E0F7',
            cursorLightColor: '#84E0F7',
            cursorBloomMult: initialProps.shaderCursorMult,
            targetOpacity: initialProps.targetOpacity,
            gradientSpread: 0.728,
            gradientShift: -0.094,
            initialLightX: 0.0,
            initialLightY: -1.36,
            initialLightZ: 0.29,
            bottomLightRadius: initialProps.bottomLightRadius,
            bottomLightIntensity: initialProps.bottomLightIntensity,
            bottomBloomMult: initialProps.bottomBloomMult,
            ambientGlow: initialProps.ambientGlow,
            bottomLightScaleX: 1.0,
            bottomLightScaleY: 0.42,
            bottomLightScaleZ: 0.1,
            modelX: 0,
            modelY: initialProps.modelY,
            modelZ: 0,
            bottomLightDiskRadius: 1.35,
            bottomLightInnerFill: 1.0,
            bottomLightAnimEnabled: true,
            bottomLightAnimSpeed: 0.5,
            bottomLightAnimAmp: 0.1,

            // --- Solid Lens Flare (identical to torus) ---
            flareEnabled: false,
            ringColor: '#ffffff',
            ringOpacity: initialProps.flareRingOpacity,
            ringRadius: 3.1492,
            ringThickness: 0.2595,
            ringIntensity: 1.891,
            ringXOffset: 0.11,
            ringYOffset: -1.38,
            ringZOffset: -0.01999,
            ringScaleX: 0.9428,
            ringScaleY: 0.9428,
            ring2Enabled: true,
            ring2Color: '#0364bf',
            ring2Opacity: initialProps.flareRing2Opacity,
            ring2Radius: 2.476,
            ring2Thickness: 1.07287,
            ring2Intensity: 23.0931,
            ring2XOffset: 0.0,
            ring2ZOffset: 0.0,
            ring2ScaleX: 1.0,
            ring2ScaleY: 1.0,
            glowFlareColor: '#0aadff',
            glowFlareOpacity: initialProps.flareGlowOpacity,
            glowFlareRadius: 3.4165,
            glowFlareIntensity: 7.3567,
            glowFlareXOffset: -2.06,
            glowFlareYOffset: -3.55,
            glowFlareZOffset: 0.11,
            glowFlareScaleX: 0.4773,
            glowFlareScaleY: 1.3397,
            glowFlareAnimEnabled: true,
            glowFlareAnimWobbleSpeed: 1.0,
            glowFlareAnimWobbleAmp: 0.06,
            glowFlareAnimPulseSpeed: 2.0,
            glowFlareAnimPulseAmp: 0.05,

            // --- Localized Glow Zone ---
            localGlowEnabled: true,
            localGlowX: 0.0,
            localGlowY: -1.5,
            localGlowZ: 0.1,
            localGlowScaleX: 0.75,
            localGlowScaleY: 0.85,
            localGlowScaleZ: 1.9414,
            localGlowRadius: 1.7716,
            localGlowIntensity: 15,
            localGlowBloomMult: 0.8,
            localGlowColor: '#539eee',
            localGlowAnimEnabled: true,
            localGlowAnimSpeed: 0.5,
            localGlowAnimAmp: 0.2,

            gradientOffsetX: 0.0,
            gradientOffsetY: 0.0,
            gradientOffsetZ: 0.0,
            cameraZ: 4.19,

            // --- Puzzle motion (premium float) ---
            rotationXBase: -0.1,
            rotationXMouse: 0.016,
            rotationYMouse: 0.066,
            swayYAmp: 0.42,
            swayYSpeed: 0.21,
            swayXAmp: 0.07,
            swayXSpeed: 0.16,
            swayZAmp: 0.05,
            swayZSpeed: 0.12,
            bobAmp: 0.045,
            bobSpeed: 0.5,
            mouseLerp: 3.0,

            // --- Line life (breathing + flowing pulse, echoes the torus conveyor) ---
            breatheAmp: 0.014,
            breatheScale: 1.4,
            breatheSpeed: 0.25,
            pulseSpeed: 0.055,
            pulseIntensity: 0.5,
            pulseWidth: 0.06,

            lightRadius: initialProps.light,
            lightIntensity: 2.7865,
            modelScale: initialProps.scale,
            bloomStrength: initialProps.bloom,
            bloomRadius: initialProps.radius,
            bloomThreshold: initialProps.bloomThreshold,
            chromaAmount: 0.00097,
            revealProgress: -1.0,
            manifestSpeed: 2.0,
            manifestAxis: 'Y',
            revealStartOffset: -2.0,
            revealEndOffset: 2,

            // --- Per-element manifestation (identical staging to torus) ---
            torusManifestSpeed: 1.5,
            torusManifestDelay: 0.2,
            haloManifestSpeed: 1.5,
            haloManifestDelay: 0.5,
            innerFlareManifestSpeed: 1.5,
            innerFlareManifestDelay: 1,
            lightFadeManifestSpeed: 3.0,
            lightFadeManifestDelay: 1,
            _torusRevealProgress: -10.0,
            _haloRevealProgress: -10.0,
            _innerFlareRevealProgress: -10.0,
            _lightFadeProgress: 0.0
        };

        // Scene Setup
        const scene = new THREE.Scene();
        const container = containerRef.current;
        if (!container) return;
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        const camera = new THREE.PerspectiveCamera(45, cw / ch, 0.1, 100);
        camera.position.z = params.cameraZ;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
        renderer.setClearColor(0x1d1d1f, 1); // Must match CSS --background exactly
        renderer.setSize(cw, ch);

        const pr = window.devicePixelRatio || 1;
        // Mobile cap raised 1.5 -> 2.5: DPR-3 phones rendered at half density
        // and the upscale looked blurry. 2.5 is visually near-native while
        // bounding bloom cost on midrange GPUs.
        const maxPR = isMobile ? 2.5 : 2.0;
        const cappedPR = Math.min(pr, maxPR);
        renderer.setPixelRatio(cappedPR);

        const maxFBWidth = cw * cappedPR;
        const maxFBHeight = ch * cappedPR;

        renderer.toneMapping = THREE.ReinhardToneMapping;
        renderer.info.autoReset = false;

        const renderTarget = new THREE.WebGLRenderTarget(cw, ch, {
            type: THREE.HalfFloatType,
            format: THREE.RGBAFormat,
            // MSAA 4x everywhere: tile-based mobile GPUs resolve MSAA nearly
            // for free, and without it the wireframe aliases badly on phones.
            samples: 4
        });

        const renderScene = new RenderPass(scene, camera);
        scene.background = new THREE.Color(0x1d1d1f);
        const composer = new EffectComposer(renderer, renderTarget);
        composer.setPixelRatio(renderer.getPixelRatio());
        composer.addPass(renderScene);

        const bloomRes = new THREE.Vector2(cw / 2, ch / 2);
        const bloomPass = new UnrealBloomPass(bloomRes, params.bloomStrength, params.bloomRadius, params.bloomThreshold);
        composer.addPass(bloomPass);

        const rgbShiftPass = new ShaderPass(RGBShiftShader);
        rgbShiftPass.uniforms['amount'].value = params.chromaAmount;
        composer.addPass(rgbShiftPass);
        composer.addPass(new OutputPass());

        // Mouse Tracking
        const mouse = new THREE.Vector2(0, 0);
        let hasInteracted = false;
        const targetMouse = new THREE.Vector2(0, 0);
        const raycaster = new THREE.Raycaster();
        const mouseWorldPos = new THREE.Vector3(params.initialLightX, params.initialLightY, params.initialLightZ);
        const targetMouseWorldPos = new THREE.Vector3(0, 0, 0);
        const invisiblePlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

        const onMouseMove = (e: MouseEvent) => {
            if (!isFocused || !isCanvasVisible || !isTabVisible) return;
            hasInteracted = true;
            targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', onMouseMove);

        const onTouch = (e: TouchEvent) => {
            if (!isFocused || !isCanvasVisible || !isTabVisible) return;
            hasInteracted = true;
            if (e.touches.length > 0) {
                targetMouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
                targetMouse.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
            }
        };
        canvas.addEventListener('touchmove', onTouch, { passive: true });
        canvas.addEventListener('touchstart', onTouch, { passive: true });

        let intersectionObserver: IntersectionObserver | null = null;
        if (typeof IntersectionObserver !== 'undefined') {
            intersectionObserver = new IntersectionObserver((entries) => {
                for (const entry of entries) {
                    isCanvasVisible = entry.isIntersecting;
                }
            }, { threshold: 0 });
            intersectionObserver.observe(container);
        }

        const onVisibilityChange = () => { isTabVisible = !document.hidden; };
        document.addEventListener('visibilitychange', onVisibilityChange);
        const onBlur = () => { isFocused = false; };
        const onFocus = () => { isFocused = true; };
        window.addEventListener('blur', onBlur);
        window.addEventListener('focus', onFocus);

        const SCROLL_IDLE_MS = 120;
        const markScrolling = () => {
            if (isMobile) return;
            isScrolling = true;
            if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
            scrollIdleTimer = setTimeout(() => { isScrolling = false; }, SCROLL_IDLE_MS);
        };
        window.addEventListener('scroll', markScrolling, { passive: true });
        window.addEventListener('wheel', markScrolling, { passive: true });
        window.addEventListener('touchmove', markScrolling, { passive: true });

        let resizeTimer: ReturnType<typeof setTimeout> | null = null;
        let isResizing = false;
        const onResize = () => {
            isResizing = true;
            const doResize = () => {
                const curRw = container.clientWidth;
                const curRh = container.clientHeight;
                camera.aspect = curRw / curRh;
                camera.updateProjectionMatrix();

                const props = getProportionalValues(curRw, curRh);
                params.modelScale = props.scale;
                bloomPass.strength = props.bloom;
                bloomPass.radius = props.radius;
                bloomPass.threshold = props.bloomThreshold;
                params.bloomStrength = props.bloom;
                params.lightRadius = props.light;
                uniforms.uLightRadius.value = params.lightRadius;
                params.bottomBloomMult = props.bottomBloomMult;
                params.cursorBloomMult = props.shaderCursorMult;
                uniforms.uBottomBloomMult.value = props.bottomBloomMult;
                uniforms.uCursorBloomMult.value = props.shaderCursorMult;
                params.lineColor = props.lineColor;
                params.targetOpacity = props.targetOpacity;
                uniforms.uLineColor.value.set(props.lineColor);
                params.modelY = props.modelY;
                params.bottomLightIntensity = props.bottomLightIntensity;
                params.bottomLightRadius = props.bottomLightRadius;
                params.ambientGlow = props.ambientGlow;
                params.ringOpacity = props.flareRingOpacity;
                params.ring2Opacity = props.flareRing2Opacity;
                params.glowFlareOpacity = props.flareGlowOpacity;
                uniforms.uBottomLightIntensity.value = props.bottomLightIntensity;
                uniforms.uBottomLightRadius.value = props.bottomLightRadius;

                if (!isManifesting) {
                    uniforms.uTorusOpacity.value = props.targetOpacity;
                }

                const curDPR = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
                let effectivePR = Math.min(curDPR, maxPR);
                const proposedFBW = curRw * effectivePR;
                const proposedFBH = curRh * effectivePR;
                if (proposedFBW > maxFBWidth || proposedFBH > maxFBHeight) {
                    const scaleW = maxFBWidth / proposedFBW;
                    const scaleH = maxFBHeight / proposedFBH;
                    effectivePR *= Math.min(scaleW, scaleH);
                }
                renderer.setPixelRatio(effectivePR);
                composer.setPixelRatio(effectivePR);
                renderer.setSize(curRw, curRh, false);
                // composer.setSize already resizes the shared renderTarget by
                // effectivePR; the old extra renderTarget.setSize(curRw, curRh)
                // shrank it back to CSS pixels and blurred the whole chain
                // after every resize (e.g. mobile address-bar show/hide).
                composer.setSize(curRw, curRh);
                composer.render();
                isResizing = false;
            };
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(doResize, 150);
        };
        window.addEventListener('resize', onResize);

        // ---- Line Shaders ----
        // Positions are baked (real puzzle contours). Vertex shader adds a very
        // subtle organic "breathing" so the wireframe feels alive, like the
        // torus conveyor flow did.
        const lineVertexShader = `
attribute float aT;
attribute float aIsVertical;

varying vec3 vPosition;
varying vec3 vWorldPosition;
varying float vT;
varying float vIsVertical;

uniform float uTime;
uniform float uBreatheAmp;
uniform float uBreatheScale;
uniform float uBreatheSpeed;

vec3 mod289v(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289v(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permutev(vec4 x) { return mod289v(((x*34.0)+10.0)*x); }
vec4 taylorInvSqrtv(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise3(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289v(i);
  vec4 p = permutev(permutev(permutev(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrtv(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
    vT = aT;
    vIsVertical = aIsVertical;

    vec3 pos = position;
    // Subtle organic breathing along the puzzle normal (local Z)
    if (uBreatheAmp > 0.0001) {
        float n = snoise3(vec3(position.xy * uBreatheScale, uTime * uBreatheSpeed));
        pos.z += n * uBreatheAmp;
    }

    vPosition = pos;
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

        const lineFragmentShader = `
uniform float uTime;
uniform vec3 uMouseCenter;
uniform vec3 uLineColor;
uniform vec3 uGlowColor;
uniform vec3 uGlowColor2;
uniform float uGradientSpread;
uniform float uGradientShift;

uniform float uLightRadius;
uniform float uLightIntensity;
uniform float uAmbientGlowIntensity;
uniform float uBottomLightRadius;
uniform float uBottomLightIntensity;
uniform vec3 uBottomLightScale;
uniform vec3 uGradientOffset;
uniform float uBottomLightDiskRadius;
uniform float uBottomLightInnerFill;
uniform float uRevealProgress;
uniform vec3 uRevealDir;
uniform float uLightFade;
uniform float uTorusOpacity;
uniform vec3 uBottomCenter;
uniform bool uBottomLightAnimEnabled;
uniform float uBottomLightAnimSpeed;
uniform float uBottomLightAnimAmp;
uniform vec3 uCursorColor;
uniform float uCursorBloomMult;
uniform float uBottomBloomMult;

uniform bool uLocalGlowEnabled;
uniform vec3 uLocalGlowCenter;
uniform vec3 uLocalGlowScale;
uniform float uLocalGlowRadius;
uniform float uLocalGlowIntensity;
uniform float uLocalGlowBloomMult;
uniform vec3 uLocalGlowColor;
uniform bool uLocalGlowAnimEnabled;
uniform float uLocalGlowAnimSpeed;
uniform float uLocalGlowAnimAmp;

uniform float uPulseSpeed;
uniform float uPulseIntensity;
uniform float uPulseWidth;

varying vec3 vPosition;
varying vec3 vWorldPosition;
varying float vT;
varying float vIsVertical;

// --- Simplex 3D Noise ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+10.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0);
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}

void main() {
    vec3 lineColor = uLineColor;

    // 1. Static Bottom Light (Disk Stroke Shape, LOCAL SPACE)
    vec3 animatedBottomCenter = uBottomCenter;
    if (uBottomLightAnimEnabled) {
        animatedBottomCenter.x += sin(uTime * uBottomLightAnimSpeed) * uBottomLightAnimAmp;
        animatedBottomCenter.z += cos(uTime * uBottomLightAnimSpeed * 0.8) * uBottomLightAnimAmp;
        animatedBottomCenter.y += sin(uTime * uBottomLightAnimSpeed * 1.2) * (uBottomLightAnimAmp * 0.5);
    }

    float rHorizontal = length(vPosition.xz - animatedBottomCenter.xz);
    float hDistStroke = abs(rHorizontal - uBottomLightDiskRadius);
    float vDist = abs(vPosition.y - animatedBottomCenter.y);

    vec3 diffBottom = vec3(hDistStroke, vDist, 0.0) / uBottomLightScale;
    float distBottomStroke = length(diffBottom);
    float edgeLight = smoothstep(uBottomLightRadius, 0.0, distBottomStroke);

    vec3 diffFill = vec3(0.0, vDist, 0.0) / uBottomLightScale;
    float distFill = length(diffFill);
    float innerLight = smoothstep(uBottomLightRadius, 0.0, distFill) * uBottomLightInnerFill;
    if (rHorizontal > uBottomLightDiskRadius) innerLight = 0.0;

    float bottomLight = max(edgeLight, innerLight);

    float rHorizGrad = length(vPosition.xz - (animatedBottomCenter.xz + uGradientOffset.xz));
    float hDistGrad = abs(rHorizGrad - uBottomLightDiskRadius);
    float vDistGrad = abs(vPosition.y - (animatedBottomCenter.y + uGradientOffset.y));

    float distGradient = length(vec3(hDistGrad, vDistGrad, 0.0) / uBottomLightScale);
    float gradientTBottom = smoothstep(0.0, uBottomLightRadius * uGradientSpread, distGradient) + uGradientShift;
    gradientTBottom = clamp(gradientTBottom, 0.0, 1.0);
    vec3 gradientGlowColorBottom = mix(uGlowColor2, uGlowColor, gradientTBottom);

    // 2. Interactive Mouse Light (ultra soft glow)
    float distMouse = distance(vWorldPosition, uMouseCenter);
    float mouseLight = smoothstep(uLightRadius, 0.0, distMouse);

    // Noise shimmer across the lines
    float noiseVal = snoise(vec3(vPosition.x * 2.0, vPosition.y * 5.0, uTime * 0.3));
    float shimmer = smoothstep(0.3, 0.7, noiseVal);

    // Flowing pulse along each contour line (echo of the torus conveyor)
    float pulsePhase = fract(vT - uTime * uPulseSpeed + vIsVertical * 0.5);
    float pulse = smoothstep(uPulseWidth, 0.0, min(pulsePhase, 1.0 - pulsePhase));

    vec3 baseCol = lineColor * (0.15 + pulse * uPulseIntensity * 0.15);

    vec3 bottomGlow = gradientGlowColorBottom * (bottomLight * uBottomLightIntensity * uBottomBloomMult);
    vec3 mouseGlow = uCursorColor * (mouseLight * uLightIntensity * uCursorBloomMult);
    vec3 ambientGlow = uGlowColor * (shimmer * uAmbientGlowIntensity);

    vec3 localGlowRes = vec3(0.0);
    if (uLocalGlowEnabled) {
        vec3 animatedLocalCenter = uLocalGlowCenter;
        if (uLocalGlowAnimEnabled) {
            animatedLocalCenter.x += sin(uTime * uLocalGlowAnimSpeed) * uLocalGlowAnimAmp;
            animatedLocalCenter.z += cos(uTime * uLocalGlowAnimSpeed * 1.1) * uLocalGlowAnimAmp;
            animatedLocalCenter.y += sin(uTime * uLocalGlowAnimSpeed * 0.8) * (uLocalGlowAnimAmp * 0.5);
        }
        vec3 diffLocal = (vPosition - animatedLocalCenter) / uLocalGlowScale;
        float distLocal = length(diffLocal);
        float lGlow = smoothstep(uLocalGlowRadius, 0.0, distLocal);
        localGlowRes = uLocalGlowColor * (lGlow * uLocalGlowIntensity * uLocalGlowBloomMult);
    }

    float finalOpacity = 1.0;

    // Manifestation reveal (bottom-up with noise edge, same as torus)
    float posProj = dot(vPosition, uRevealDir);
    float revealMask = 1.0 - smoothstep(uRevealProgress, uRevealProgress + 0.8, posProj);
    finalOpacity *= revealMask;

    finalOpacity *= uTorusOpacity;
    if (finalOpacity < 0.01) discard;

    vec3 finalColor = baseCol + (bottomGlow + mouseGlow + ambientGlow + localGlowRes) * uLightFade;
    gl_FragColor = vec4(finalColor * finalOpacity, finalOpacity);
}
`;

        const uniforms = {
            uTime: { value: 0 },
            uMouseCenter: { value: new THREE.Vector3(0, 0, 0) },
            uLineColor: { value: new THREE.Color(params.lineColor) },
            uGlowColor: { value: new THREE.Color(params.glowColor) },
            uAmbientGlowIntensity: { value: params.ambientGlow || 0.8 },
            uGlowColor2: { value: new THREE.Color(params.glowColor2) },
            uCursorColor: { value: new THREE.Color(params.cursorLightColor) },
            uCursorBloomMult: { value: params.cursorBloomMult },
            uBottomBloomMult: { value: params.bottomBloomMult },
            uGradientSpread: { value: params.gradientSpread },
            uGradientShift: { value: params.gradientShift },
            uLightRadius: { value: params.lightRadius },
            uLightIntensity: { value: params.lightIntensity },
            uBottomLightRadius: { value: params.bottomLightRadius },
            uBottomLightIntensity: { value: params.bottomLightIntensity },
            uBottomLightScale: { value: new THREE.Vector3(params.bottomLightScaleX, params.bottomLightScaleY, params.bottomLightScaleZ) },
            uGradientOffset: { value: new THREE.Vector3(params.gradientOffsetX, params.gradientOffsetY, params.gradientOffsetZ) },
            uBottomLightDiskRadius: { value: params.bottomLightDiskRadius },
            uBottomLightInnerFill: { value: params.bottomLightInnerFill },
            uBottomLightAnimEnabled: { value: params.bottomLightAnimEnabled },
            uBottomLightAnimSpeed: { value: params.bottomLightAnimSpeed },
            uBottomLightAnimAmp: { value: params.bottomLightAnimAmp },
            uRevealProgress: { value: params.revealProgress },
            uRevealDir: { value: new THREE.Vector3(0, 1, 0) },
            uHaloRevealProgress: { value: -10.0 },
            uInnerFlareRevealProgress: { value: -10.0 },
            uLightFade: { value: 0.0 },
            uTorusOpacity: { value: 0.0 },
            uBottomCenter: { value: new THREE.Vector3(params.initialLightX, params.initialLightY, params.initialLightZ) },
            uLocalGlowEnabled: { value: params.localGlowEnabled },
            uLocalGlowCenter: { value: new THREE.Vector3(params.localGlowX, params.localGlowY, params.localGlowZ) },
            uLocalGlowScale: { value: new THREE.Vector3(params.localGlowScaleX, params.localGlowScaleY, params.localGlowScaleZ) },
            uLocalGlowRadius: { value: params.localGlowRadius },
            uLocalGlowIntensity: { value: params.localGlowIntensity },
            uLocalGlowBloomMult: { value: params.localGlowBloomMult },
            uLocalGlowColor: { value: new THREE.Color(params.localGlowColor) },
            uLocalGlowAnimEnabled: { value: params.localGlowAnimEnabled },
            uLocalGlowAnimSpeed: { value: params.localGlowAnimSpeed },
            uLocalGlowAnimAmp: { value: params.localGlowAnimAmp },
            uBreatheAmp: { value: params.breatheAmp },
            uBreatheScale: { value: params.breatheScale },
            uBreatheSpeed: { value: params.breatheSpeed },
            uPulseSpeed: { value: params.pulseSpeed },
            uPulseIntensity: { value: params.pulseIntensity },
            uPulseWidth: { value: params.pulseWidth }
        };

        const lineMaterial = new THREE.ShaderMaterial({
            vertexShader: lineVertexShader,
            fragmentShader: lineFragmentShader,
            uniforms,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        // --- Solid Lens Flare Material (identical to TorusScene) ---
        const flareUniforms = {
            uRingColor: { value: new THREE.Color(params.ringColor) },
            uRingOpacity: { value: params.ringOpacity },
            uRingRadius: { value: params.ringRadius },
            uRingThickness: { value: params.ringThickness },
            uRingIntensity: { value: params.ringIntensity },
            uRingOffset: { value: new THREE.Vector2(params.ringXOffset, params.ringZOffset) },
            uRingScale: { value: new THREE.Vector2(params.ringScaleX, params.ringScaleY) },
            uRing2Enabled: { value: params.ring2Enabled },
            uRing2Color: { value: new THREE.Color(params.ring2Color) },
            uRing2Opacity: { value: params.ring2Opacity },
            uRing2Radius: { value: params.ring2Radius },
            uRing2Thickness: { value: params.ring2Thickness },
            uRing2Intensity: { value: params.ring2Intensity },
            uRing2Offset: { value: new THREE.Vector2(params.ring2XOffset, params.ring2ZOffset) },
            uRing2Scale: { value: new THREE.Vector2(params.ring2ScaleX, params.ring2ScaleY) },
            uGlowColor: { value: new THREE.Color(params.glowFlareColor) },
            uGlowOpacity: { value: params.glowFlareOpacity },
            uGlowRadius: { value: params.glowFlareRadius },
            uGlowIntensity: { value: params.glowFlareIntensity },
            uGlowOffset: { value: new THREE.Vector2(params.glowFlareXOffset, params.glowFlareZOffset) },
            uGlowScale: { value: new THREE.Vector2(params.glowFlareScaleX, params.glowFlareScaleY) },
            uGlowYOffset: { value: params.glowFlareYOffset },
            uGlowAnimEnabled: { value: params.glowFlareAnimEnabled },
            uGlowAnimWobbleSpeed: { value: params.glowFlareAnimWobbleSpeed },
            uGlowAnimWobbleAmp: { value: params.glowFlareAnimWobbleAmp },
            uGlowAnimPulseSpeed: { value: params.glowFlareAnimPulseSpeed },
            uGlowAnimPulseAmp: { value: params.glowFlareAnimPulseAmp },
            uRevealProgress: uniforms.uRevealProgress,
            uRevealDir: uniforms.uRevealDir,
            uHaloRevealProgress: uniforms.uHaloRevealProgress,
            uInnerFlareRevealProgress: uniforms.uInnerFlareRevealProgress,
            uLightFade: uniforms.uLightFade,
            uTorusOpacity: uniforms.uTorusOpacity,
            uRingYOffset: { value: params.ringYOffset },
            uTime: uniforms.uTime
        };

        const flareVertexShader = `
varying vec2 vUv;
varying vec3 vPos;

void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

        const flareFragmentShader = `
uniform vec3 uRingColor;
uniform float uRingOpacity;
uniform float uRingRadius;
uniform float uRingThickness;
uniform float uRingIntensity;
uniform vec2 uRingOffset;
uniform vec2 uRingScale;
uniform bool uRing2Enabled;
uniform vec3 uRing2Color;
uniform float uRing2Opacity;
uniform float uRing2Radius;
uniform float uRing2Thickness;
uniform float uRing2Intensity;
uniform vec2 uRing2Offset;
uniform vec2 uRing2Scale;
uniform vec3 uGlowColor;
uniform float uGlowOpacity;
uniform float uGlowRadius;
uniform float uGlowIntensity;
uniform vec2 uGlowOffset;
uniform vec2 uGlowScale;
uniform float uGlowYOffset;
uniform bool uGlowAnimEnabled;
uniform float uGlowAnimWobbleSpeed;
uniform float uGlowAnimWobbleAmp;
uniform float uGlowAnimPulseSpeed;
uniform float uGlowAnimPulseAmp;

uniform float uRevealProgress;
uniform float uHaloRevealProgress;
uniform float uInnerFlareRevealProgress;
uniform vec3 uRevealDir;
uniform float uLightFade;
uniform float uTorusOpacity;
uniform float uRingYOffset;
uniform float uTime;

varying vec2 vUv;
varying vec3 vPos;

void main() {
    vec3 groupPos = vec3(vPos.x, uRingYOffset, -vPos.y);
    float posProjRing = dot(groupPos, uRevealDir);
    float flareFadeWidth = 0.8;
    float revealRing = 1.0 - smoothstep(uHaloRevealProgress, uHaloRevealProgress + flareFadeWidth, posProjRing);

    vec3 glowGroupPos = vec3(vPos.x, uGlowYOffset, -vPos.y);
    float posProjGlow = dot(glowGroupPos, uRevealDir);
    float revealGlow = 1.0 - smoothstep(uInnerFlareRevealProgress, uInnerFlareRevealProgress + flareFadeWidth, posProjGlow);

    // --- Ring layer (outer halo) ---
    vec2 ringPos = (vPos.xy - uRingOffset) / uRingScale;
    float rRing = length(ringPos);
    float ringDist = abs(rRing - uRingRadius * 0.8);
    float ringGlow = smoothstep(uRingThickness, 0.0, ringDist) * 0.5;
    vec3 ringResult = (uRingColor * ringGlow * uRingIntensity) * revealRing;
    float ringAlpha = ringGlow * uRingOpacity * revealRing;

    // --- Ring 2 layer ---
    vec3 ring2Result = vec3(0.0);
    float ring2Alpha = 0.0;
    if (uRing2Enabled) {
        vec2 ring2Pos = (vPos.xy - uRing2Offset) / uRing2Scale;
        float rRing2 = length(ring2Pos);
        float ring2Dist = abs(rRing2 - uRing2Radius * 0.8);
        float ring2Glow = smoothstep(uRing2Thickness, 0.0, ring2Dist) * 0.5;
        ring2Result = (uRing2Color * ring2Glow * uRing2Intensity) * revealRing;
        ring2Alpha = ring2Glow * uRing2Opacity * revealRing;
    }

    // --- Glow layer (inner center flare) ---
    vec2 glowWobble = vec2(0.0);
    float glowPulse = 1.0;
    if (uGlowAnimEnabled) {
        glowWobble = vec2(sin(uTime * 1.2 * uGlowAnimWobbleSpeed) * uGlowAnimWobbleAmp, cos(uTime * 0.9 * uGlowAnimWobbleSpeed) * (uGlowAnimWobbleAmp * 1.33));
        glowPulse += sin(uTime * uGlowAnimPulseSpeed) * uGlowAnimPulseAmp;
    }
    vec2 glowPos = (vPos.xy - (uGlowOffset + glowWobble)) / uGlowScale;
    float rGlow = length(glowPos);
    float centerGlow = smoothstep(uGlowRadius * 0.4 * glowPulse, 0.0, rGlow);
    vec3 glowResult = (uGlowColor * centerGlow * uGlowIntensity) * revealGlow;
    float glowAlpha = centerGlow * uGlowOpacity * revealGlow;

    vec3 color = ringResult + ring2Result + glowResult;
    float alpha = max(max(ringAlpha, ring2Alpha), glowAlpha);

    color *= uLightFade;
    alpha *= uLightFade;

    if (alpha < 0.001) discard;
    gl_FragColor = vec4(color, alpha);
}
`;

        const flareMaterial = new THREE.ShaderMaterial({
            vertexShader: flareVertexShader,
            fragmentShader: flareFragmentShader,
            uniforms: flareUniforms,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });

        let flareMeshRef: any = null;
        let puzzleGroup: any = null;
        let linesLoaded = false;
        let pendingManifest = false;

        let isManifesting = false;

        let modelBounds = { min: -1, max: 1 };
        function updateModelBounds() {
            if (!puzzleGroup) return;
            const box = new THREE.Box3().setFromObject(puzzleGroup);
            if (params.manifestAxis === 'Y') {
                modelBounds.min = Math.min(box.min.y, params.ringYOffset, params.glowFlareYOffset);
                modelBounds.max = Math.max(box.max.y, params.ringYOffset, params.glowFlareYOffset);
            } else if (params.manifestAxis === 'X') {
                modelBounds.min = box.min.x;
                modelBounds.max = box.max.x;
            } else {
                modelBounds.min = box.min.z;
                modelBounds.max = box.max.z;
            }
        }

        function triggerManifestation() {
            if (!linesLoaded) { pendingManifest = true; return; }
            isManifesting = true;
            updateModelBounds();

            const mw = container ? container.clientWidth : window.innerWidth;
            const mh = container ? container.clientHeight : window.innerHeight;
            const currentProps = getProportionalValues(mw, mh);

            params.modelScale = currentProps.scale;
            params.modelY = currentProps.modelY;
            params.bottomLightIntensity = currentProps.bottomLightIntensity;
            params.bottomLightRadius = currentProps.bottomLightRadius;
            params.bottomBloomMult = currentProps.bottomBloomMult;
            params.ambientGlow = currentProps.ambientGlow;
            params.lineColor = currentProps.lineColor;
            params.targetOpacity = currentProps.targetOpacity;
            params.ringOpacity = currentProps.flareRingOpacity;
            params.ring2Opacity = currentProps.flareRing2Opacity;
            params.glowFlareOpacity = currentProps.flareGlowOpacity;

            uniforms.uLineColor.value.set(currentProps.lineColor);
            uniforms.uBottomLightIntensity.value = currentProps.bottomLightIntensity;
            uniforms.uBottomLightRadius.value = currentProps.bottomLightRadius;
            uniforms.uBottomBloomMult.value = currentProps.bottomBloomMult;

            const start = modelBounds.min + params.revealStartOffset;
            const end = modelBounds.max + params.revealEndOffset;

            params.revealProgress = start;
            params._torusRevealProgress = start;
            params._haloRevealProgress = start;
            params._innerFlareRevealProgress = start;
            params._lightFadeProgress = 0.0;

            uniforms.uRevealDir.value.set(0, 1, 0);

            let manifestElapsed = 0;
            let lastFrameTime = performance.now();

            const animateReveal = () => {
                if (isDestroyed) return;
                const now = performance.now();
                const dt = (now - lastFrameTime) / 1000.0;
                lastFrameTime = now;
                manifestElapsed += dt;

                const baseSpeed = params.manifestSpeed;
                const increment = dt * baseSpeed;
                let allDone = true;

                if (manifestElapsed >= params.torusManifestDelay) {
                    if (params._torusRevealProgress < end) {
                        params._torusRevealProgress += increment * params.torusManifestSpeed;
                        if (params._torusRevealProgress >= end) params._torusRevealProgress = end;
                        else allDone = false;
                    }
                } else { allDone = false; }

                if (manifestElapsed >= params.haloManifestDelay) {
                    if (params._haloRevealProgress < end) {
                        params._haloRevealProgress += increment * params.haloManifestSpeed;
                        if (params._haloRevealProgress >= end) params._haloRevealProgress = end;
                        else allDone = false;
                    }
                } else { allDone = false; }

                if (manifestElapsed >= params.innerFlareManifestDelay) {
                    if (params._innerFlareRevealProgress < end) {
                        params._innerFlareRevealProgress += increment * params.innerFlareManifestSpeed;
                        if (params._innerFlareRevealProgress >= end) params._innerFlareRevealProgress = end;
                        else allDone = false;
                    }
                } else { allDone = false; }

                if (manifestElapsed >= params.lightFadeManifestDelay) {
                    if (params._lightFadeProgress < 1.0) {
                        params._lightFadeProgress += (dt * params.lightFadeManifestSpeed);
                        if (params._lightFadeProgress >= 1.0) params._lightFadeProgress = 1.0;
                        else allDone = false;
                    }
                } else { allDone = false; }

                const totalDist = end - start;
                const currentDist = params._torusRevealProgress - start;
                const progressFactor = Math.min(1.0, Math.max(0.0, currentDist / totalDist));

                params.revealProgress = params._torusRevealProgress;
                uniforms.uRevealProgress.value = params._torusRevealProgress;
                uniforms.uHaloRevealProgress.value = params._haloRevealProgress;
                uniforms.uInnerFlareRevealProgress.value = params._innerFlareRevealProgress;
                uniforms.uLightFade.value = params._lightFadeProgress;
                uniforms.uTorusOpacity.value = progressFactor * params.targetOpacity;

                if (!allDone) {
                    (window as any).revealAnimId = requestAnimationFrame(animateReveal);
                } else {
                    params.revealProgress = end;
                    uniforms.uRevealProgress.value = end;
                    uniforms.uHaloRevealProgress.value = end;
                    uniforms.uInnerFlareRevealProgress.value = end;
                    uniforms.uLightFade.value = 1.0;
                    uniforms.uTorusOpacity.value = params.targetOpacity;
                    isManifesting = false;
                }
            };
            animateReveal();
        }

        // ---- Build group: flare plane + puzzle wireframe from JSON ----
        puzzleGroup = new THREE.Group();
        if (params.flareEnabled) {
            const flareGeo = new THREE.PlaneGeometry(20, 20);
            flareMeshRef = new THREE.Mesh(flareGeo, flareMaterial);
            flareMeshRef.rotation.x = -Math.PI / 2;
            flareMeshRef.position.set(0, params.ringYOffset, 0);
            puzzleGroup.add(flareMeshRef);
        }
        scene.add(puzzleGroup);

        // Inner group so premium float rotation doesn't affect the flare plane
        const puzzleInner = new THREE.Group();
        puzzleGroup.add(puzzleInner);

        fetch('/puzzle-lines.json')
            .then((r) => r.json())
            .then((data) => {
                if (isDestroyed) return;
                const geo = new THREE.BufferGeometry();
                geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(data.segments), 3));
                geo.setAttribute('aT', new THREE.BufferAttribute(new Float32Array(data.aT), 1));
                geo.setAttribute('aIsVertical', new THREE.BufferAttribute(new Float32Array(data.aIsVertical), 1));
                puzzleInner.add(new THREE.LineSegments(geo, lineMaterial));
                linesLoaded = true;
                if (pendingManifest) {
                    pendingManifest = false;
                    triggerManifestation();
                }
            })
            .catch((e) => console.error('Failed to load puzzle lines:', e));

        // Animation Loop
        const clock = new THREE.Clock();
        const NORMAL_FRAME_INTERVAL = 1000 / 60;
        const SCROLL_FRAME_INTERVAL = 1000 / 15;
        let lastRenderTime = 0;

        function animate() {
            (window as any).torusAnimId = requestAnimationFrame(animate);
            if (!isCanvasVisible || !isTabVisible) return;

            const targetFrameInterval = isScrolling ? SCROLL_FRAME_INTERVAL : NORMAL_FRAME_INTERVAL;
            const nowMs = performance.now();
            if (nowMs - lastRenderTime < targetFrameInterval - 1) return;
            lastRenderTime = nowMs;

            renderer.info.reset();

            let delta = clock.getDelta();
            if (delta > 0.1) delta = 0.1;
            internalTime += delta;
            const elapsedTime = internalTime;

            // Smoothly interpolate mouse physics
            mouse.lerp(targetMouse, delta * params.mouseLerp);
            raycaster.setFromCamera(mouse, camera);
            raycaster.ray.intersectPlane(invisiblePlane, targetMouseWorldPos);
            if (!hasInteracted) { targetMouseWorldPos.set(9999, 9999, 9999); }
            const lerpSpeed = Math.min(1.0, delta * 6.0);
            mouseWorldPos.lerp(targetMouseWorldPos, lerpSpeed);

            // Calculate hover proximity factor (mouse distance to center of the model)
            const modelCenter = new THREE.Vector3(0, 0, 0);
            let hoverFactor = 0.0;
            if (hasInteracted) {
                const rawMouseDist = mouseWorldPos.distanceTo(modelCenter);
                hoverFactor = Math.max(0, 1.0 - rawMouseDist / 2.8);
            }

            // Soften and expand the interactive mouse light radius
            uniforms.uLightRadius.value = params.lightRadius * 2.2;
            uniforms.uLightIntensity.value = params.lightIntensity * (0.15 + hoverFactor * 1.85);

            // Position mouse light at the bottom center of the model (with subtle X parallax)
            const interactiveLightPos = new THREE.Vector3(
                hasInteracted ? mouseWorldPos.x * 0.35 : 0.0,
                params.initialLightY - 0.2, // pinned to bottom
                params.initialLightZ
            );

            uniforms.uTime.value = elapsedTime;
            uniforms.uMouseCenter.value.copy(interactiveLightPos);
            uniforms.uAmbientGlowIntensity.value = params.ambientGlow || 0.8;

            camera.position.z = params.cameraZ;

            if (puzzleGroup) {
                puzzleGroup.position.set(
                    params.modelX,
                    params.modelY + Math.sin(elapsedTime * params.bobSpeed) * params.bobAmp,
                    params.modelZ
                );
                puzzleGroup.scale.setScalar(params.modelScale);
            }
            // Premium slow float: gentle sway, never edge-on, + mouse parallax
            puzzleInner.rotation.set(
                params.rotationXBase + Math.sin(elapsedTime * params.swayXSpeed) * params.swayXAmp - mouse.y * params.rotationXMouse,
                Math.sin(elapsedTime * params.swayYSpeed) * params.swayYAmp + mouse.x * params.rotationYMouse,
                Math.sin(elapsedTime * params.swayZSpeed) * params.swayZAmp
            );

            uniforms.uCursorBloomMult.value = params.cursorBloomMult;
            uniforms.uBottomBloomMult.value = params.bottomBloomMult;
            uniforms.uBottomLightDiskRadius.value = params.bottomLightDiskRadius;
            uniforms.uBottomLightInnerFill.value = params.bottomLightInnerFill;
            uniforms.uGradientSpread.value = params.gradientSpread;
            uniforms.uGradientShift.value = params.gradientShift;
            uniforms.uBottomCenter.value.set(params.initialLightX, params.initialLightY, params.initialLightZ);
            uniforms.uBottomLightRadius.value = params.bottomLightRadius;
            uniforms.uBottomLightIntensity.value = params.bottomLightIntensity;
            uniforms.uBottomLightAnimEnabled.value = params.bottomLightAnimEnabled;
            uniforms.uBottomLightAnimSpeed.value = params.bottomLightAnimSpeed;
            uniforms.uBottomLightAnimAmp.value = params.bottomLightAnimAmp;
            uniforms.uBottomLightScale.value.set(params.bottomLightScaleX, params.bottomLightScaleY, params.bottomLightScaleZ);
            uniforms.uGradientOffset.value.set(params.gradientOffsetX, params.gradientOffsetY, params.gradientOffsetZ);

            uniforms.uBreatheAmp.value = params.breatheAmp;
            uniforms.uBreatheScale.value = params.breatheScale;
            uniforms.uBreatheSpeed.value = params.breatheSpeed;
            uniforms.uPulseSpeed.value = params.pulseSpeed;
            uniforms.uPulseIntensity.value = params.pulseIntensity;
            uniforms.uPulseWidth.value = params.pulseWidth;

            uniforms.uLocalGlowEnabled.value = params.localGlowEnabled;
            uniforms.uLocalGlowCenter.value.set(params.localGlowX, params.localGlowY, params.localGlowZ);
            uniforms.uLocalGlowAnimEnabled.value = params.localGlowAnimEnabled;
            uniforms.uLocalGlowAnimSpeed.value = params.localGlowAnimSpeed;
            uniforms.uLocalGlowAnimAmp.value = params.localGlowAnimAmp;
            uniforms.uLocalGlowScale.value.set(params.localGlowScaleX, params.localGlowScaleY, params.localGlowScaleZ);
            uniforms.uLocalGlowRadius.value = params.localGlowRadius;
            uniforms.uLocalGlowIntensity.value = params.localGlowIntensity;
            uniforms.uLocalGlowBloomMult.value = params.localGlowBloomMult;

            // Flare uniforms
            flareUniforms.uRingColor.value.set(params.ringColor);
            flareUniforms.uRingOpacity.value = params.ringOpacity;
            flareUniforms.uRingRadius.value = params.ringRadius;
            flareUniforms.uRingThickness.value = params.ringThickness;
            flareUniforms.uRingIntensity.value = params.ringIntensity;
            flareUniforms.uRingOffset.value.set(params.ringXOffset, params.ringZOffset);
            flareUniforms.uRingScale.value.set(params.ringScaleX, params.ringScaleY);
            flareUniforms.uRing2Enabled.value = params.ring2Enabled;
            flareUniforms.uRing2Color.value.set(params.ring2Color);
            flareUniforms.uRing2Opacity.value = params.ring2Opacity;
            flareUniforms.uRing2Radius.value = params.ring2Radius;
            flareUniforms.uRing2Thickness.value = params.ring2Thickness;
            flareUniforms.uRing2Intensity.value = params.ring2Intensity;
            flareUniforms.uRing2Offset.value.set(params.ring2XOffset, params.ring2ZOffset);
            flareUniforms.uRing2Scale.value.set(params.ring2ScaleX, params.ring2ScaleY);
            flareUniforms.uGlowColor.value.set(params.glowFlareColor);
            flareUniforms.uGlowOpacity.value = params.glowFlareOpacity;
            flareUniforms.uGlowRadius.value = params.glowFlareRadius;
            flareUniforms.uGlowIntensity.value = params.glowFlareIntensity;
            flareUniforms.uGlowOffset.value.set(params.glowFlareXOffset, params.glowFlareZOffset);
            flareUniforms.uGlowScale.value.set(params.glowFlareScaleX, params.glowFlareScaleY);
            flareUniforms.uGlowYOffset.value = params.glowFlareYOffset;
            flareUniforms.uGlowAnimEnabled.value = params.glowFlareAnimEnabled;
            flareUniforms.uGlowAnimWobbleSpeed.value = params.glowFlareAnimWobbleSpeed;
            flareUniforms.uGlowAnimWobbleAmp.value = params.glowFlareAnimWobbleAmp;
            flareUniforms.uGlowAnimPulseSpeed.value = params.glowFlareAnimPulseSpeed;
            flareUniforms.uGlowAnimPulseAmp.value = params.glowFlareAnimPulseAmp;
            flareUniforms.uRingYOffset.value = params.ringYOffset;
            if (flareMeshRef) {
                flareMeshRef.position.set(0, params.ringYOffset, 0);
            }

            if (isCanvasVisible && isTabVisible && !isResizing) {
                composer.render();
            }
        }

        function initGui() {
            const gui = new GUI({ title: 'Puzzle Tuner' });
            const colorsFolder = gui.addFolder('Colors');
            colorsFolder.addColor(params, 'lineColor').name('Line Color').onChange((val: any) => uniforms.uLineColor.value.set(val));
            colorsFolder.addColor(params, 'glowColor').name('Glow Color').onChange((val: any) => uniforms.uGlowColor.value.set(val));
            colorsFolder.addColor(params, 'glowColor2').name('Glow Color 2').onChange((val: any) => uniforms.uGlowColor2.value.set(val));
            colorsFolder.addColor(params, 'cursorLightColor').name('Cursor Color').onChange((val: any) => uniforms.uCursorColor.value.set(val));

            const motionFolder = gui.addFolder('Motion');
            motionFolder.add(params, 'swayYAmp', 0, 1.2).name('Sway Y Amp');
            motionFolder.add(params, 'swayYSpeed', 0, 1).name('Sway Y Speed');
            motionFolder.add(params, 'swayXAmp', 0, 0.5).name('Sway X Amp');
            motionFolder.add(params, 'swayZAmp', 0, 0.3).name('Sway Z Amp');
            motionFolder.add(params, 'bobAmp', 0, 0.2).name('Bob Amp');
            motionFolder.add(params, 'bobSpeed', 0, 2).name('Bob Speed');
            motionFolder.add(params, 'rotationXBase', -1, 1).name('Base Tilt');

            const lifeFolder = gui.addFolder('Line Life');
            lifeFolder.add(params, 'breatheAmp', 0, 0.1).name('Breathe Amp');
            lifeFolder.add(params, 'breatheSpeed', 0, 2).name('Breathe Speed');
            lifeFolder.add(params, 'pulseSpeed', 0, 0.5).name('Pulse Speed');
            lifeFolder.add(params, 'pulseIntensity', 0, 3).name('Pulse Intensity');
            lifeFolder.add(params, 'pulseWidth', 0, 0.3).name('Pulse Width');

            const lightFolder = gui.addFolder('Bottom Light');
            lightFolder.add(params, 'bottomLightDiskRadius', 0, 4).name('Disk Radius');
            lightFolder.add(params, 'bottomLightIntensity', 0, 5).name('Intensity');
            lightFolder.add(params, 'bottomLightScaleY', 0.05, 2).name('Scale Y');
            lightFolder.add(params, 'initialLightY', -3, 1).name('Center Y');

            const bloomFolder = gui.addFolder('Bloom');
            bloomFolder.add(params, 'bloomStrength', 0.0, 1.0).name('Strength').onChange((val: any) => bloomPass.strength = val);
            bloomFolder.add(params, 'bloomThreshold', 0.0, 1.0).name('Threshold').onChange((val: any) => bloomPass.threshold = val);

            const scaleFolder = gui.addFolder('Layout');
            scaleFolder.add(params, 'modelScale', 0.1, 1.2).name('Scale');
            scaleFolder.add(params, 'modelY', -1, 1).name('Y Position');
        }

        if (debug) initGui();
        updateModelBounds();
        params.modelScale = 0;

        (window as any).triggerTorusManifest = triggerManifestation;
        if (shouldManifest) {
            setTimeout(triggerManifestation, 100);
        }

        animate();

        return () => {
            isDestroyed = true;
            if ((window as any).torusAnimId) cancelAnimationFrame((window as any).torusAnimId);
            if ((window as any).revealAnimId) cancelAnimationFrame((window as any).revealAnimId);
            if (intersectionObserver) intersectionObserver.disconnect();
            document.removeEventListener('visibilitychange', onVisibilityChange);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('scroll', markScrolling);
            window.removeEventListener('wheel', markScrolling);
            window.removeEventListener('touchmove', markScrolling);
            window.removeEventListener('blur', onBlur);
            window.removeEventListener('focus', onFocus);
            window.removeEventListener('resize', onResize);
            if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
            if (resizeTimer) clearTimeout(resizeTimer);
            document.querySelectorAll('.lil-gui').forEach(el => el.remove());
            try {
                if (typeof renderer !== 'undefined' && renderer) renderer.dispose();
                if (typeof scene !== 'undefined' && scene) scene.traverse((obj: any) => {
                    if (obj.geometry) obj.geometry.dispose();
                    if (obj.material) {
                        if (Array.isArray(obj.material)) obj.material.forEach((m: any) => m.dispose());
                        else obj.material.dispose();
                    }
                });
            } catch (e) { }
        };
    }, [shouldManifest, debug]);

    return (
        <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'auto', background: 'transparent', touchAction: 'pan-y' }} />
        </div>
    );
}
