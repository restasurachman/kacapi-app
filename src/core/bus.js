// Play Event bus: SATU event petikan -> audio, getaran senar, sorotan, dan animasi tangan/jari.
// type 'cue'   : instruksi tiba lebih awal (tangan mulai mendekat), hanya dari scheduler repertoar
// type 'pluck' : saat petikan (audio + getaran + jari)
import { getMode, resolveRandom } from '../config/modes.js';
const subs = new Set();
export const bus = {
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
  emit(ev) { subs.forEach((fn) => fn(ev)); },
};
// Masukan pengguna (mouse/keyboard/sentuh/pad). Tangan dan teknik ditentukan aturan mode:
// Random/Kuis: aturan nomor senar. Repertoire: masukan manual diabaikan, data repertoar yang menentukan.
export function firePlay(s, source, velocity = 0.8) {
  if (getMode() === 'repertoire') return;
  bus.emit({ type: 'pluck', stringId: s.id, group: s.group, source, velocity, time: performance.now(), ...resolveRandom(s.id), finger: null });
}
// Dari scheduler repertoar: hand/finger/technique mengikuti data, tidak diubah berdasarkan nomor senar.
export function fireScheduled(ev, s, type) {
  bus.emit({ type, stringId: s.id, group: s.group, source: 'repertoire', velocity: 0.8, time: performance.now(),
    hand: ev.hand, finger: ev.finger, technique: ev.technique, eventId: ev.id });
}
