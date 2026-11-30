// Jalankan: node --import ./tests/register.mjs tests/organology.test.mjs
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { partOf, buildBottomHole, HOLE_MM } from '../src/scene/organology.js';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('OK  ', name); };

// Adegan sintetis dengan ukuran badan dan posisi tumpang sari seperti kacapi.glb (satuan scene; panjang badan 12.8 = 940 mm).
const scene = new THREE.Scene();
const body = new THREE.Mesh(new THREE.BoxGeometry(4.06, 1.3, 12.8), new THREE.MeshBasicMaterial()); body.name = 'Cube_Material_0'; body.position.set(0.02, 0.57, 0.54); scene.add(body);
const tum = new THREE.Object3D(); tum.name = 'tumpangsari'; tum.position.set(0.02, 1.22, -4.62); scene.add(tum);

ok('partOf mengenali bottom hole dan bagian lain', () => {
  assert.equal(partOf('BottomHole'), 'bottomhole'); assert.equal(partOf('BottomHoleXray'), 'bottomhole'); assert.equal(partOf('Cube_Material_0'), 'resonator');
  assert.equal(partOf('string-03-mesh'), 'dawai'); assert.equal(partOf('inang-07-mesh'), 'inang'); assert.equal(partOf('Cylinder.050_Material.003_0'), 'mataitik'); assert.equal(partOf('Cylinder.005_Material.010_0'), 'pureut');
});
ok('lubang berada di dalam badan, di antara tumpang sari dan ujung senar, di bawah pelat bawah', () => {
  const h = buildBottomHole(scene), b = new THREE.Box3().setFromObject(body), s = new THREE.Box3().setFromObject(h.solid);
  assert.ok(s.min.x > b.min.x && s.max.x < b.max.x && s.min.z > b.min.z && s.max.z < b.max.z);
  assert.ok(s.min.z > tum.position.z, 'di sisi senar dari tumpang sari'); assert.ok(s.max.y < b.min.y + 0.01 && s.min.y > b.min.y - 0.01, 'tepat di bidang bawah');
  const f = 12.8 / HOLE_MM.body; assert.ok(Math.abs((s.max.z - s.min.z) - HOLE_MM.len * f) < 0.05, 'panjang sesuai 238 mm'); assert.ok(Math.abs((s.max.x - s.min.x) - HOLE_MM.wid * f) < 0.05, 'lebar sesuai 72 mm');
  assert.ok(Math.abs((s.min.z - tum.position.z) - HOLE_MM.gap * f) < 0.05, 'jarak 130 mm dari tumpang sari');
});
ok('penanda tembus pandang di permukaan atas, tersembunyi sampai diaktifkan', () => {
  const h = buildBottomHole(scene), b = new THREE.Box3().setFromObject(body);
  assert.equal(h.ghost.visible, false); assert.ok(h.ghost.position.y > b.max.y && h.ghost.position.y < b.max.y + 0.02); assert.equal(h.ghost.children.length, 2);
  assert.equal(h.ghost.children[0].userData.part, 'bottomhole');
});
ok('tanpa tumpang sari atau resonator: tidak membuat apa pun (tidak merusak model)', () => {
  const s2 = new THREE.Scene(); s2.add(body.clone()); assert.equal(buildBottomHole(s2), null); assert.equal(buildBottomHole(new THREE.Scene()), null);
});
ok('model tidak dimodifikasi: tidak ada anak baru di adegan sumber', () => { const before = scene.children.length; buildBottomHole(scene); assert.equal(scene.children.length, before); });
console.log(`\n${n} kelompok uji lulus`);
