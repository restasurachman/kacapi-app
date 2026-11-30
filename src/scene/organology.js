// Organologi bersama untuk semua tampilan kacapi (Beranda, Anatomi, Praktik, slide). Model kacapi.glb TIDAK diubah.
import * as THREE from 'three';

// Nama mesh di model -> id bagian. Tumpang sari dan paku kecil tidak punya mesh (penanda di AnatomyViewer).
export function partOf(n = '') {
  if (n === 'Cube_Material_0') return 'resonator';
  if (n === 'BottomHole' || n === 'BottomHoleXray') return 'bottomhole';
  if (/^string-\d+-mesh$/.test(n)) return 'dawai';
  if (/^inang-\d+-mesh$/.test(n)) return 'inang';
  const m = /^Cylinder(?:\.(\d+))?_Material/.exec(n);
  if (m) return +(m[1] || 0) <= 19 ? 'pureut' : 'mataitik'; // Cylinder, .001-.019 = pasak tinggi; .042-.061 = bulatan pipih
  return null;
}

// Bottom hole (lubang resonator) menurut diagram dimensi kacapi siter (PERKIRAAN dari gambar): panjang badan 940 mm; lubang +- 238 x 72 mm,
// ujung terdekat +- 130 mm dari tumpang sari, di pelat bawah. Lobe besar mengarah ke tumpang sari. Ganti angka di sini bila ada ukuran resmi.
export const HOLE_MM = { len: 238, wid: 72, gap: 130, body: 940 };
export const HOLE_PTS = [[0, 0.62], [0.02, 0.4], [0.1, 0.27], [0.3, 0.25], [0.52, 0.25], [0.6, 0.1], [0.72, 0], [0.88, 0.02], [0.99, 0.28], [1, 0.6], [0.93, 0.9], [0.8, 1], [0.4, 1], [0.1, 0.98], [0.01, 0.85]]; // [u: 0 ujung jauh..1 dekat tumpang sari, v: melintang]

// Mengembalikan { solid, ghost }: solid = bukaan gelap di pelat bawah (terlihat dari bawah); ghost = penanda tembus pandang di permukaan atas
// (terlihat dari atas, ditampilkan bila prop xray aktif). Keduanya SIBLING dari scene, tidak ditambahkan ke model.
export function buildBottomHole(src) {
  src.updateMatrixWorld(true);
  let res = null, tum = null; src.traverse((o) => { if (o.isMesh && partOf(o.name) === 'resonator') res = o; if (o.name === 'tumpangsari') tum = o; });
  if (!res || !tum) return null;
  const rb = new THREE.Box3().setFromObject(res), t = tum.getWorldPosition(new THREE.Vector3());
  const f = (rb.max.z - rb.min.z) / HOLE_MM.body, L = HOLE_MM.len * f, W = HOLE_MM.wid * f, zFar = t.z + HOLE_MM.gap * f + L, cx = (rb.min.x + rb.max.x) / 2;
  const pts = new THREE.CatmullRomCurve3(HOLE_PTS.map(([u, v]) => new THREE.Vector3(cx + (v - 0.5) * W, zFar - u * L, 0)), true).getPoints(80).map((p) => new THREE.Vector2(p.x, p.y));
  const geo = new THREE.ShapeGeometry(new THREE.Shape(pts)); geo.rotateX(Math.PI / 2); // bidang XZ, normal menghadap bawah

  const solid = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#0b0507', roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
  solid.position.y = rb.min.y - 0.004; solid.name = 'BottomHole'; solid.userData.part = 'bottomhole';

  const ghost = new THREE.Group(); ghost.name = 'BottomHoleXray'; ghost.position.y = rb.max.y + 0.004; ghost.renderOrder = 2;
  const fill = new THREE.Mesh(geo.clone(), new THREE.MeshBasicMaterial({ color: '#E7B65C', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
  fill.userData.part = 'bottomhole'; fill.name = 'BottomHoleXray';
  const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, 0, p.y))), new THREE.LineBasicMaterial({ color: '#E7B65C', transparent: true, opacity: 0.9 }));
  ghost.add(fill, line); ghost.visible = false;
  return { solid, ghost, size: { L, W }, box: rb };
}
