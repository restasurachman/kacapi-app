// Kamera interaktif: 4 preset POV + zoom (tombol, scroll, pinch) + orbit/pan terbatas + reset. Tidak menyentuh simulasi.
import { useEffect, useMemo, useRef } from 'react';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export const POVS = { depan: 'POV Depan', atas: 'POV Atas', samping: 'POV Samping', pemain: 'POV Pemain' };
// [arah dari titik fokus, pengali jarak]. Pemain duduk di sisi +X menghadap -X. "Depan" = sisi penonton (-X). Ubah di sini bila definisinya berbeda.
const PRESET = { pemain: [[0.85, 0.55, 0], 1], depan: [[-0.95, 0.35, 0], 1.25], samping: [[0, 0.3, 1], 1.5], atas: [[0.06, 1, 0], 1.35] };
const MIN_D = 4, MAX_D = 30, MAX_DRIFT = 3.5;

export default function CameraRig({ pov, resetKey, zoom, pan }) {
  const { scene } = useGLTF('/models/kacapi.glb');
  const camera = useThree((s) => s.camera), controls = useThree((s) => s.controls);
  const { center, box, dist } = useMemo(() => {
    scene.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(scene), s = b.getSize(new THREE.Vector3());
    return { center: b.getCenter(new THREE.Vector3()), box: b.clone().expandByScalar(0.35), dist: Math.max(s.x, s.z) * 0.9 };
  }, [scene]);
  const first = useRef(true), goal = useRef(null);

  useEffect(() => { // ganti POV atau reset: kembali ke preset aktif (posisi playhead/simulasi tidak terpengaruh)
    if (!controls) return;
    const [d, m] = PRESET[pov], pos = center.clone().addScaledVector(new THREE.Vector3(...d).normalize(), dist * m);
    if (first.current) { first.current = false; camera.position.copy(pos); controls.target.copy(center); controls.update(); }
    else goal.current = { pos, tgt: center.clone() };
  }, [controls, pov, resetKey]);
  useEffect(() => { if (!controls) return; const stop = () => { goal.current = null; }; controls.addEventListener('start', stop); return () => controls.removeEventListener('start', stop); }, [controls]);
  useEffect(() => { // tombol zoom
    if (!controls || !zoom) return;
    const v = camera.position.clone().sub(controls.target);
    goal.current = { pos: controls.target.clone().add(v.setLength(THREE.MathUtils.clamp(v.length() * zoom.f, MIN_D, MAX_D))), tgt: controls.target.clone() };
  }, [zoom]);

  useFrame((_, dt) => {
    if (!controls) return;
    const g = goal.current;
    if (g) { const k = 1 - Math.exp(-dt * 8); camera.position.lerp(g.pos, k); controls.target.lerp(g.tgt, k); if (camera.position.distanceTo(g.pos) < 0.03) goal.current = null; controls.update(); }
    const off = controls.target.clone().sub(center); // kamera tetap mengarah ke area instrumen
    if (off.length() > MAX_DRIFT) controls.target.copy(center).add(off.setLength(MAX_DRIFT));
    const p = camera.position; // jangan menembus badan kacapi: dorong keluar lewat sisi terdekat
    if (box.containsPoint(p)) {
      const d = [p.x - box.min.x, box.max.x - p.x, p.y - box.min.y, box.max.y - p.y, p.z - box.min.z, box.max.z - p.z], i = d.indexOf(Math.min(...d));
      if (i === 0) p.x = box.min.x; else if (i === 1) p.x = box.max.x; else if (i === 2) p.y = box.min.y; else if (i === 3) p.y = box.max.y; else if (i === 4) p.z = box.min.z; else p.z = box.max.z;
    }
  });
  return (
    <OrbitControls makeDefault enableDamping minDistance={MIN_D} maxDistance={MAX_D} minPolarAngle={0.02} maxPolarAngle={1.5} screenSpacePanning
      mouseButtons={{ LEFT: -1, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE }}
      touches={{ ONE: -1, TWO: THREE.TOUCH.DOLLY_PAN }} />
  );
}
