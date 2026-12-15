"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type Progress = { current: number };

/* ─────────────────────── Geometria ─────────────────────── */

// Traços do símbolo oficial < ↑ > no espaço 400×400 do logótipo
const SYMBOL: { pts: [number, number][]; w: number; accent: boolean }[] = [
  { pts: [[120, 140], [64, 200], [120, 260]], w: 26, accent: false },
  { pts: [[280, 140], [336, 200], [280, 260]], w: 26, accent: false },
  { pts: [[200, 290], [200, 118]], w: 30, accent: true },
  { pts: [[148, 168], [200, 112], [252, 168]], w: 30, accent: true },
];

function buildGeometry(count: number, radius: number, symbolWidth: number) {
  const pos = new Float32Array(count * 3);
  const target = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  const accent = new Float32Array(count);

  // segmentos do símbolo, pesados pelo comprimento
  const segs: { a: [number, number]; b: [number, number]; w: number; accent: boolean; len: number }[] = [];
  SYMBOL.forEach((s) => {
    for (let i = 0; i < s.pts.length - 1; i++) {
      const a = s.pts[i], b = s.pts[i + 1];
      segs.push({ a, b, w: s.w, accent: s.accent, len: Math.hypot(b[0] - a[0], b[1] - a[1]) });
    }
  });
  const totalLen = segs.reduce((t, s) => t + s.len, 0);
  const scale = symbolWidth / 300;

  const dust = Math.floor(count * 0.14);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const shell = count - dust;

  for (let i = 0; i < count; i++) {
    const r = Math.random();
    rand[i] = r;
    let x: number, y: number, z: number;

    if (i < shell) {
      // esfera de Fibonacci com ligeira espessura
      const yy = 1 - (i / (shell - 1)) * 2;
      const rad = Math.sqrt(1 - yy * yy);
      const th = golden * i;
      const k = radius * (0.92 + Math.random() * 0.12);
      x = Math.cos(th) * rad * k;
      y = yy * k;
      z = Math.sin(th) * rad * k;

      // alvo: um ponto num dos traços do símbolo
      let pick = Math.random() * totalLen;
      let seg = segs[0];
      for (const s of segs) {
        if (pick <= s.len) { seg = s; break; }
        pick -= s.len;
      }
      const t = Math.random();
      const ang = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(Math.random()) * seg.w * 0.5;
      const sx = seg.a[0] + (seg.b[0] - seg.a[0]) * t + Math.cos(ang) * rr;
      const sy = seg.a[1] + (seg.b[1] - seg.a[1]) * t + Math.sin(ang) * rr;
      target[i * 3] = (sx - 200) * scale;
      target[i * 3 + 1] = -(sy - 200) * scale + 0.22;
      target[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
      accent[i] = seg.accent ? 1 : 0;
    } else {
      // poeira ambiente: dá profundidade e fica onde está
      x = (Math.random() - 0.5) * radius * 6;
      y = (Math.random() - 0.5) * radius * 3.6;
      z = (Math.random() - 0.5) * radius * 3 - 1;
      target[i * 3] = x;
      target[i * 3 + 1] = y;
      target[i * 3 + 2] = z;
      accent[i] = -1;
    }
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aTarget", new THREE.BufferAttribute(target, 3));
  g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  g.setAttribute("aAccent", new THREE.BufferAttribute(accent, 1));
  return g;
}

/* ─────────────────────── Shaders ─────────────────────── */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uSize;
  uniform float uPR;
  uniform vec2 uMouse;
  uniform vec3 uLime;
  uniform vec3 uWhite;
  uniform vec3 uCool;
  attribute vec3 aTarget;
  attribute float aRand;
  attribute float aAccent;
  varying vec3 vColor;
  varying float vAlpha;

  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }

  void main() {
    bool isDust = aAccent < -0.5;
    vec3 p = position;

    // respiração orgânica da esfera
    float n = sin(p.x * 1.7 + uTime * 0.6) * cos(p.y * 1.9 + uTime * 0.5) * sin(p.z * 1.3 + uTime * 0.45);
    if (!isDust) p += normalize(p) * n * 0.2;
    p *= mix(0.2, 1.0, uIntro);
    p = rotX(0.35 + uMouse.y * 0.08) * rotY(uTime * 0.11 + uMouse.x * 0.12) * p;

    // morph escalonado: cada partícula parte no seu momento
    float m = isDust ? 0.0 : smoothstep(aRand * 0.45, 0.55 + aRand * 0.45, uMorph);
    vec3 t = aTarget + vec3(sin(uTime * 0.9 + aRand * 20.0), cos(uTime * 0.8 + aRand * 13.0), 0.0) * 0.012;
    vec3 pos = mix(p, t, m);
    float mid = sin(m * 3.14159);
    pos += vec3(cos(aRand * 40.0), sin(aRand * 37.0), cos(aRand * 17.0)) * mid * 0.55;

    // repulsão do cursor
    vec2 d = pos.xy - uMouse;
    float dist = length(d);
    float f = smoothstep(1.05, 0.0, dist) * (isDust ? 0.4 : 1.0);
    pos.xy += normalize(d + 1e-4) * f * 0.42;
    pos.z += f * 0.35;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.55 + aRand * 0.9) * mix(1.0, 1.25, m);
    gl_PointSize = size * uPR * (1.0 / -mv.z);

    // cor: esfera em branco/frio com faíscas de lima; símbolo em branco + lima exatos
    vec3 sphereCol = aRand > 0.9 ? uLime : mix(uWhite, uCool, step(0.55, aRand));
    vec3 symbolCol = aAccent > 0.5 ? uLime : uWhite;
    vColor = isDust ? uCool : mix(sphereCol, symbolCol, m);
    vColor += uLime * f * 0.6;
    float depth = smoothstep(-3.0, 2.0, pos.z);
    vAlpha = (isDust ? 0.35 : mix(0.35 + depth * 0.55, 0.95, m)) * uIntro;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

/* ─────────────────────── Cena ─────────────────────── */

function Particles({ progress, mobile, reduced }: { progress: Progress; mobile: boolean; reduced: boolean }) {
  const { viewport, gl, size } = useThree();
  const points = useRef<THREE.Points>(null);
  const mouse = useRef(new THREE.Vector2(10, 10));
  const smooth = useRef({ morph: 0, intro: 0, mx: 10, my: 10, gx: 0 });

  const aspect = size.width / size.height;
  const radius = mobile ? 1.05 : 1.6;
  const symbolWidth = Math.min(3.2, viewport.width * 0.6);
  const count = mobile ? 7000 : 16000;

  const geometry = useMemo(() => buildGeometry(count, radius, symbolWidth), [count, radius, symbolWidth]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uIntro: { value: reduced ? 1 : 0 },
          uSize: { value: mobile ? 22 : 26 },
          uPR: { value: Math.min(gl.getPixelRatio(), 2) },
          uMouse: { value: new THREE.Vector2(10, 10) },
          uLime: { value: new THREE.Color("#D4FF3A") },
          uWhite: { value: new THREE.Color("#F4F7FA") },
          uCool: { value: new THREE.Color("#7C8799") },
        },
      }),
    [gl, mobile, reduced],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    const onLeave = () => mouse.current.set(10, 10);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useFrame((state, delta) => {
    const s = smooth.current;
    const u = material.uniforms;
    const dt = Math.min(delta, 0.05);
    const ready = (window as unknown as { __dbReady?: boolean }).__dbReady;
    if (!reduced) u.uTime.value += dt;
    s.intro += ((ready ? 1 : 0) - s.intro) * (reduced ? 1 : dt * 1.6);
    s.morph += (progress.current - s.morph) * Math.min(1, dt * 4);
    u.uIntro.value = s.intro;
    u.uMorph.value = s.morph;

    // a esfera começa à direita (desktop) e centra-se ao formar o símbolo
    const startX = mobile || aspect < 1.1 ? 0 : viewport.width * 0.2;
    const gx = startX * (1 - Math.min(1, s.morph * 1.4));
    s.gx = gx;
    if (points.current) points.current.position.x = gx;
    const startY = mobile ? viewport.height * 0.27 : 0;
    if (points.current) points.current.position.y = startY * (1 - Math.min(1, s.morph * 1.4));

    // rato em coordenadas locais do objeto (plano z = 0)
    const tx = mouse.current.x === 10 ? 10 : (mouse.current.x * viewport.width) / 2 - gx;
    const ty = mouse.current.y === 10 ? 10 : (mouse.current.y * viewport.height) / 2;
    s.mx += (tx - s.mx) * Math.min(1, dt * 6);
    s.my += (ty - s.my) * Math.min(1, dt * 6);
    u.uMouse.value.set(s.mx, s.my);
    state.invalidate();
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}

export default function HeroCanvas({ progress, active }: { progress: Progress; active: boolean }) {
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 40 }}
      dpr={[1, mobile ? 1.5 : 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
    >
      <Particles progress={progress} mobile={mobile} reduced={reduced} />
    </Canvas>
  );
}
