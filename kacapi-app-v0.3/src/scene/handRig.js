// HandModel rig: dua tangan dari hands.glb (46 joint, 5 jari x 4 sendi per tangan). Murni matematika, tanpa React.
// Orientasi dan arah tekuk jari DITURUNKAN dari pose bind (bukan ditebak): lihat deriveFrame.
import * as THREE from 'three';

export const FINGERS = ['a', 'b', 'c', 'd', 'e']; // jempol, telunjuk, tengah, manis, kelingking
const PART = { a: 'Thumb', b: 'Index', c: 'Middle', d: 'Ring', e: 'Pinky' };
export const PEAK = [0.5, 0.95, 0.6]; // sudut tekuk maksimum sendi 1..3 (rad) saat jari menyentuh senar
export const REST_K = 0.3;            // tekuk siaga (fraksi PEAK): jari rileks
const THUMB_K = 0.6;
// Orientasi tangan di scene: jari menunjuk -X (ke senar jauh), punggung tangan ke +Y; pemain di sisi +X.
const DESIRED = new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();

export function buildRig(root, scale) {
  root.updateMatrixWorld(true);
  const bones = []; root.traverse((o) => { if (o.isBone) bones.push(o); });
  const rig = {};
  for (const [side, key] of [['Left', 'L'], ['Right', 'R']]) {
    const pre = `J_${side}_Hand`, get = (part, k) => bones.find((b) => b.name.startsWith(`${pre}${part}${k}_`));
    const wrist = bones.find((b) => b.name.startsWith(`${pre}_`));
    if (!wrist || !get('Middle', 4)) throw new Error(`rig tangan ${side} tidak lengkap`);
    const wp = (b) => b.getWorldPosition(V()), w0 = wp(wrist);
    // kerangka tangan pada pose bind: fwd = pergelangan -> ujung jari tengah, thumb-side = kelingking -> telunjuk
    const fwd = wp(get('Middle', 4)).sub(w0).normalize();
    const t = wp(get('Index', 1)).sub(wp(get('Pinky', 1))); t.addScaledVector(fwd, -t.dot(fwd)).normalize();
    const up = V().crossVectors(fwd, t).multiplyScalar(key === 'R' ? 1 : -1).normalize(); // punggung tangan
    const palm = up.clone().negate(), sideV = V().crossVectors(up, fwd);
    const brest = new THREE.Matrix4().makeBasis(fwd, sideV, up);
    const qRel = Q().setFromRotationMatrix(new THREE.Matrix4().multiplyMatrices(DESIRED, brest.clone().transpose()));
    const qWrist = qRel.multiply(wrist.getWorldQuaternion(Q()));
    const fingers = {};
    for (const f of FINGERS) {
      const b = [1, 2, 3].map((k) => get(PART[f], k)), tip = get(PART[f], 4);
      const joints = b.map((bone, i) => {
        const dir = wp(i < 2 ? b[i + 1] : tip).sub(wp(bone)).normalize();
        const axis = V().crossVectors(dir, palm).normalize().applyQuaternion(bone.getWorldQuaternion(Q()).invert()); // sumbu tekuk ke arah telapak
        return { bone, rest: bone.quaternion.clone(), axis };
      });
      fingers[f] = { joints, tip, thumb: f === 'a' };
    }
    rig[key] = { wrist, qWrist, ws: wrist.getWorldScale(V()).x, scale, fingers, off: {}, size: wp(get('Middle', 4)).sub(w0).length() * scale };
  }
  return rig;
}

const tq = Q();
export function poseFinger(fg, k) { // k = 0 lurus (rest bind), 1 = PEAK
  fg.joints.forEach((j, i) => j.bone.quaternion.copy(j.rest).multiply(tq.setFromAxisAngle(j.axis, PEAK[i] * k * (fg.thumb ? THUMB_K : 1))));
}
export function poseAll(h, ks) { for (const f of FINGERS) poseFinger(h.fingers[f], ks[f] ?? REST_K); }

const M = new THREE.Matrix4(), PI = new THREE.Matrix4(), S = V();
export function placeWrist(h, pos, vis = 1) { // posisi dunia pergelangan + skala (vis 0..1 untuk muncul/hilang)
  const s = h.ws * h.scale * Math.max(vis, 0.001);
  M.compose(pos, h.qWrist, S.set(s, s, s));
  h.wrist.parent.updateWorldMatrix(true, false);
  M.premultiply(PI.copy(h.wrist.parent.matrixWorld).invert()).decompose(h.wrist.position, h.wrist.quaternion, h.wrist.scale);
  h.wrist.updateMatrixWorld(true);
}
// Vektor pergelangan -> ujung jari f saat f di PEAK dan jari lain siaga (di-cache). Dipakai agar ujung jari mendarat tepat di senar.
export function tipOffset(h, f) {
  if (h.off[f]) return h.off[f];
  poseAll(h, { [f]: 1 }); placeWrist(h, V(), 1);
  return (h.off[f] = h.fingers[f].tip.getWorldPosition(V()));
}
