// HandAnimationController: dua tangan rigged (hands.glb) bergerak independen.
// Siklus: hidden -> approach (cue) -> pluck -> hold -> return -> hidden. Satu event bus menggerakkan tangan, audio, dan getaran.
import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { bus } from '../core/bus.js';
import { HAND_SIDE, TECHNIQUE_CONFIG } from '../config/modes.js';
import { PLUCK_FRAC } from '../config/fingers.js';
import { FINGERS, REST_K, buildRig, poseAll, placeWrist, tipOffset } from './handRig.js';

useGLTF.preload('/models/hands.glb');
export const HAND_SCALE = 8; // skala model tangan terhadap scene (tangan ~1.3 satuan; jarak antar senar ~0.18). Sesuaikan bila perlu.
const HOVER = 0.75, LIFT_AFTER = 0.2, RETURN_AFTER = 1.4, HIDE_AFTER = 2.6; // detik
const REST = { R: new THREE.Vector3(3.4, 2.1, -3.2), L: new THREE.Vector3(3.4, 2.1, 2.7) }; // pergelangan di posisi istirahat (sisi pemain)
const P = new THREE.Vector3();

export default function Hands({ hits }) {
  const { scene } = useGLTF('/models/hands.glb');
  const { obj, rig, st } = useMemo(() => {
    const obj = clone(scene); obj.traverse((o) => { if (o.isSkinnedMesh) { o.frustumCulled = false; o.castShadow = true; } });
    const rig = buildRig(obj, HAND_SCALE), st = {};
    for (const k of ['R', 'L']) st[k] = { pos: REST[k].clone(), target: REST[k].clone(), vis: 0, visT: 0, since: 99, sincePluck: 99, phase: 'hidden',
      fing: Object.fromEntries(FINGERS.map((f) => [f, { t: 9, last: -9 }])) };
    obj.visible = false; return { obj, rig, st };
  }, [scene]);
  const byId = useMemo(() => Object.fromEntries(hits.map((h) => [h.s.id, h])), [hits]);

  useEffect(() => bus.on((ev) => {
    const k = HAND_SIDE[ev.hand], h = st[k], hit = byId[ev.stringId]; if (!h || !hit) return;
    let f = ev.finger || TECHNIQUE_CONFIG[ev.technique]?.finger; // finger null = otomatis: jari yang paling lama istirahat
    if (!f) f = FINGERS.reduce((a, b) => (h.fing[a].last < h.fing[b].last ? a : b));
    P.set(hit.c.x, hit.c.y, hit.zR + PLUCK_FRAC * (hit.zL - hit.zR)); // titik petik di senar
    h.target.copy(P).sub(tipOffset(rig[k], f)); // pergelangan ditempatkan agar ujung jari f mendarat di senar
    if (ev.type === 'cue') { h.target.y += HOVER; h.phase = 'approach'; }
    else { h.fing[f].t = 0; h.fing[f].last = performance.now(); h.phase = 'pluck'; h.sincePluck = 0; }
    h.since = 0; h.visT = 1;
  }), [byId, rig, st]);

  useFrame((_, dt) => {
    let any = false;
    for (const k of ['R', 'L']) {
      const h = st[k], r = rig[k]; h.since += dt; h.sincePluck += dt;
      if (h.phase === 'pluck' && h.sincePluck > LIFT_AFTER) { h.phase = 'hold'; h.target.y += HOVER * 0.6; }
      if ((h.phase === 'hold' || h.phase === 'approach') && h.since > RETURN_AFTER) { h.phase = 'return'; h.target.copy(REST[k]); }
      if (h.since > HIDE_AFTER) h.visT = 0;
      h.vis += (h.visT - h.vis) * (1 - Math.exp(-dt * 7));
      if (h.vis < 0.01 && h.visT === 0) { h.vis = 0; h.phase = 'hidden'; continue; }
      any = true;
      h.pos.lerp(h.target, 1 - Math.exp(-dt * (h.phase === 'approach' ? 9 : h.phase === 'pluck' ? 20 : 6)));
      const ks = {};
      for (const f of FINGERS) { const g = h.fing[f]; g.t += dt; const env = g.t < 0.05 ? g.t / 0.05 : Math.exp(-(g.t - 0.05) / 0.16); ks[f] = REST_K + (1 - REST_K) * Math.min(1, env); }
      poseAll(r, ks); placeWrist(r, h.pos, h.vis);
    }
    obj.visible = any;
  });
  return <primitive object={obj} />;
}
