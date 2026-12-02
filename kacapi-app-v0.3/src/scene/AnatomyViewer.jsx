import { Suspense, useEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { anatomi } from '../content/materi.js';

useGLTF.preload('/models/kacapi.glb');
const AMBER = new THREE.Color(1, 0.55, 0.1);

// Nama mesh di model -> id bagian. Tumpang sari dan paku kecil tidak punya mesh (lihat marker).
export function partOf(n = '') {
  if (n === 'Cube_Material_0') return 'resonator';
  if (/^string-\d+-mesh$/.test(n)) return 'dawai';
  if (/^inang-\d+-mesh$/.test(n)) return 'inang';
  const m = /^Cylinder(?:\.(\d+))?_Material/.exec(n);
  if (m) return +(m[1] || 0) <= 19 ? 'pureut' : 'mataitik'; // Cylinder, .001-.019 = pasak tinggi; .042-.061 = bulatan pipih
  return null;
}

// Bottom hole (lubang resonator) menurut diagram dimensi kacapi siter (perkiraan dari gambar): panjang badan 940 mm; lubang +- 238 x 72 mm,
// ujung dekat tumpang sari +- 130 mm dari tumpang sari, di pelat bawah. Bentuk: lobe besar mengarah ke tumpang sari. File model TIDAK diubah.
const HOLE_MM = { len: 238, wid: 72, gap: 130, body: 940 };
const HOLE_PTS = [[0, 0.62], [0.02, 0.4], [0.1, 0.27], [0.3, 0.25], [0.52, 0.25], [0.6, 0.1], [0.72, 0], [0.88, 0.02], [0.99, 0.28], [1, 0.6], [0.93, 0.9], [0.8, 1], [0.4, 1], [0.1, 0.98], [0.01, 0.85]];
function bottomHole(res, tum) { // u: 0 = ujung jauh, 1 = dekat tumpang sari; v: 0..1 melintang badan
  const rb = new THREE.Box3().setFromObject(res), f = (rb.max.z - rb.min.z) / HOLE_MM.body, L = HOLE_MM.len * f, W = HOLE_MM.wid * f;
  const zNear = tum.z + HOLE_MM.gap * f, zFar = zNear + L, cx = (rb.min.x + rb.max.x) / 2;
  const pts = new THREE.CatmullRomCurve3(HOLE_PTS.map(([u, v]) => new THREE.Vector3(cx + (v - 0.5) * W, zFar - u * L, 0)), true).getPoints(80).map((p) => new THREE.Vector2(p.x, p.y));
  const geo = new THREE.ShapeGeometry(new THREE.Shape(pts)); geo.rotateX(Math.PI / 2); // bidang XZ, normal menghadap bawah
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#0b0507', roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.y = rb.min.y - 0.004; m.name = 'BottomHole'; m.userData.part = 'bottomhole'; return m;
}

function Model({ sel, onSelect, resetKey, view }) {
  const { scene } = useGLTF('/models/kacapi.glb');
  const camera = useThree((s) => s.camera), controls = useThree((s) => s.controls);
  const { root, meshes, center, size, markers } = useMemo(() => {
    const root = scene.clone(true), meshes = [];
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (!o.isMesh) return;
      o.material = o.material.clone();
      o.userData.part = partOf(o.name) || partOf(o.parent?.name);
      meshes.push(o);
    });
    const resMesh = meshes.find((m) => m.userData.part === 'resonator'), tumP = root.getObjectByName('tumpangsari')?.getWorldPosition(new THREE.Vector3());
    if (resMesh && tumP) { const h = bottomHole(resMesh, tumP); root.add(h); meshes.push(h); }
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
    const tum = root.getObjectByName('tumpangsari')?.getWorldPosition(new THREE.Vector3());
    const peg = new THREE.Box3(); meshes.filter((m) => m.userData.part === 'pureut').forEach((m) => peg.expandByObject(m));
    const markers = {
      tumpangsari: tum && { pos: tum, dim: [size.x * 0.48, 0.1, 0.1] },
      pakukecil: !peg.isEmpty() && { pos: new THREE.Vector3(peg.max.x, peg.max.y + 0.1, peg.min.z - 0.25), dim: [0.22, 0.22, 0.22] },
    };
    return { root, meshes, center, size, markers };
  }, [scene]);

  useEffect(() => {
    const d = Math.max(size.x, size.z) * 1.1;
    if (view === 'bawah') camera.position.set(center.x + d * 0.45, center.y - d * 0.85, center.z + d * 0.2); // tampak dari bawah (bottom hole)
    else camera.position.set(center.x + d * 0.8, center.y + d * 0.7, center.z + d * 0.45);
    if (controls) { controls.target.copy(center); controls.update(); } else camera.lookAt(center);
  }, [camera, controls, center, size, resetKey, view]);

  useEffect(() => { // sorot bagian terpilih, redupkan sisanya
    meshes.forEach((m) => {
      const on = m.userData.part === sel, dim = sel && !on, mat = m.material;
      if (mat.transparent !== !!dim) { mat.transparent = !!dim; mat.needsUpdate = true; }
      mat.opacity = dim ? 0.15 : 1; mat.depthWrite = !dim;
      if (mat.emissive) mat.emissive.copy(on ? AMBER : new THREE.Color(0)).multiplyScalar(on ? 0.7 : 1);
    });
  }, [sel, meshes]);

  const pick = (id) => (e) => { e.stopPropagation(); onSelect?.(id); };
  return (
    <>
      <primitive object={root} onPointerDown={onSelect ? (e) => { const p = e.object.userData.part; if (p) { e.stopPropagation(); onSelect(p); } } : undefined} />
      {onSelect && Object.entries(markers).map(([id, m]) => m && (
        <mesh key={id} position={m.pos} renderOrder={5} onPointerDown={pick(id)}>
          <boxGeometry args={m.dim} />
          <meshBasicMaterial color={sel === id ? '#ffb347' : '#4aa3e8'} transparent opacity={sel === id ? 1 : 0.55} depthTest={false} />
        </mesh>
      ))}
    </>
  );
}

export default function AnatomyViewer({ sel = null, onSelect, hero = false, resetKey = 0, view = 'atas' }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 40, near: 0.1, far: 300 }}>
      <hemisphereLight args={['#ffffff', '#3a2a1a', 1.1]} />
      <directionalLight position={[6, 10, 4]} intensity={1.6} />
      <Suspense fallback={null}><Model sel={sel} onSelect={onSelect} resetKey={resetKey} view={view} /></Suspense>
      <OrbitControls makeDefault enablePan={!hero} enableZoom={!hero} autoRotate={hero} autoRotateSpeed={0.8} minDistance={4} maxDistance={40} />
    </Canvas>
  );
}
