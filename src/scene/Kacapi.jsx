import { useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import cfg from '../config/strings.config.json';
import { bus, firePlay } from '../core/bus';

const HIT_W = 0.16, HIT_H = 0.3; // hitbox tak terlihat; jarak antar senar sekitar 0.18
useGLTF.preload('/models/kacapi.glb');

// Getaran: senar digeser ke atas (sumbu Y dunia) sepanjang bentang. Bentuk setengah gelombang sin(pi*k), peluruhan exp(-t/tau).
// Frekuensi visual sengaja rendah (terlihat di 60 fps), bukan frekuensi suara.
const AMP = 0.045; // simpangan maksimum (satuan scene; jarak antar senar sekitar 0.18)
const VERT = `
vec4 wp = modelMatrix * vec4(transformed, 1.0);
float k = clamp((wp.z - uZ0) / (uZ1 - uZ0), 0.0, 1.0);
wp.y += uAmp * sin(3.14159265 * k) * sin(6.2831853 * uF * uT);
vec4 mvPosition = viewMatrix * wp;
gl_Position = projectionMatrix * mvPosition;`;

export default function Kacapi() {
  const { scene } = useGLTF('/models/kacapi.glb');
  const glow = useRef({}), mats = useRef({}), vib = useRef({});

  const { hits, center } = useMemo(() => {
    scene.updateMatrixWorld(true);
    const center = new THREE.Vector3();
    // Batas getar: tumpangsari (kanan pemain, tetap) dan inang tiap senar (kiri pemain)
    const tum = scene.getObjectByName('tumpangsari');
    const tz = tum ? tum.getWorldPosition(new THREE.Vector3()).z : null;
    const hits = cfg.strings.map((s) => {
      const node = scene.getObjectByName(s.nodeName);
      if (!node) console.warn('node tidak ditemukan', s.nodeName);
      const box = new THREE.Box3().setFromObject(node);
      const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
      const bass = s.group === 'bass';
      const inang = scene.getObjectByName(`inang-${String(s.id).padStart(2, '0')}`);
      const zL = inang ? new THREE.Box3().setFromObject(inang).getCenter(new THREE.Vector3()).z : box.max.z;
      const zR = tz ?? box.min.z;
      const v = (vib.current[s.id] = { amp: 0, t: 0, tau: bass ? 1.6 : 0.8,
        u: { uAmp: { value: 0 }, uT: { value: 0 }, uF: { value: bass ? 9 : 14 }, uZ0: { value: zR }, uZ1: { value: zL } } });
      node.traverse((o) => {
        if (!o.isMesh) return;
        o.material = o.material.clone();
        if (!o.material.emissive) o.material.emissive = new THREE.Color(0);
        o.material.onBeforeCompile = (sh) => {
          Object.assign(sh.uniforms, v.u);
          sh.vertexShader = 'uniform float uAmp, uT, uF, uZ0, uZ1;\n' + sh.vertexShader.replace('#include <project_vertex>', VERT);
        };
        (mats.current[s.id] ||= []).push(o.material);
      });
      center.add(c);
      return { s, c, zR, zL, len: zL - zR }; // hitbox hanya di antara tumpangsari dan inang
    });
    center.divideScalar(hits.length);
    return { hits, center };
  }, [scene]);

  useEffect(() => bus.on((ev) => {
    if (ev.type !== 'pluck') return; // 'cue' hanya untuk tangan yang mulai mendekat
    glow.current[ev.stringId] = 1;
    const v = vib.current[ev.stringId];
    if (v) { v.amp = Math.min(AMP * 1.3, v.amp * Math.exp(-v.t / v.tau) + AMP * ev.velocity); v.t = 0; }
  }), []);
  useFrame((_, dt) => {
    for (const id in vib.current) {
      const v = vib.current[id]; if (v.amp === 0) continue;
      v.t += dt; const a = v.amp * Math.exp(-v.t / v.tau);
      v.u.uT.value = v.t; v.u.uAmp.value = a;
      if (a < 0.0005) { v.amp = 0; v.u.uAmp.value = 0; }
    }
    for (const id in glow.current) {
      const v = (glow.current[id] *= Math.exp(-dt * 6));
      mats.current[id]?.forEach((m) => m.emissive.setRGB(1, 0.55, 0.1).multiplyScalar(v));
      if (v < 0.01) delete glow.current[id];
    }
  });

  return (
    <>
      <primitive object={scene} />
      {hits.map(({ s, c, zR, zL, len }) => (
        <mesh key={s.id} position={[c.x, c.y, (zL + zR) / 2]}
          onPointerDown={(e) => { e.stopPropagation(); firePlay(s, e.pointerType === 'touch' ? 'touch' : 'mouse'); }}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse' && e.buttons === 1) firePlay(s, 'mouse'); }}>
          <boxGeometry args={[HIT_W, HIT_H, len]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}
