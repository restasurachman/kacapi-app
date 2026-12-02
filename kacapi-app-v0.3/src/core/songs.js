// Notasi: "Da2/1 Mi2/0.5 r/1 Da2+Da1/2" -> nada+oktaf (nama sampel), /ketukan, r=jeda, +=serempak.
const IDX = { da: 0, mi: 1, na: 2, ti: 3, la: 4 };
export function noteId(n) {
  const m = /^(da|mi|na|ti|la)([1-4])$/i.exec(n);
  if (!m) throw new Error('Nada tidak dikenal: ' + n);
  return (m[2] - 1) * 5 + IDX[m[1].toLowerCase()] + 1; // Da1=senar 01 ... La4=senar 20
}
export function parseSong(text, bpm) {
  const beat = 60000 / bpm; let t = 0; const events = [];
  for (const tok of text.trim().split(/\s+/)) {
    const [p, d] = tok.split('/'); const dur = (d ? parseFloat(d) : 1) * beat;
    if (p.toLowerCase() !== 'r') events.push({ t, d: dur, ids: p.split('+').map(noteId) });
    t += dur;
  }
  return { events, end: t };
}
