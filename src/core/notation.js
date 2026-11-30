// NotationMapper: angka 1-5 (da mi na ti la) + wilayah nada -> nomor senar. Wilayah eksplisit, bukan konvensi titik:
// high = Tinggi (senar 1-5), medium = Sedang (6-10), low = Rendah (11-15), lower = Lebih rendah (16-20).
// Cara menulis titik pada partitur untuk tiap wilayah belum dikonfirmasi: pengisi data menentukan wilayah dari diagram pemetaan.
export const REGIONS = ['high', 'medium', 'low', 'lower'];
export const REGION_LABEL = { high: 'Tinggi', medium: 'Sedang', low: 'Rendah', lower: 'Lebih rendah' };
export const DEGREE = ['da', 'mi', 'na', 'ti', 'la'];
export const HAND_NAME = { A: 'tangan kanan', B: 'tangan kiri' };
export const FINGER_NAME = { a: 'ibu jari', b: 'telunjuk', c: 'jari tengah', d: 'jari manis', e: 'kelingking' };

export function stringFor(number, region) {
  const r = REGIONS.indexOf(region);
  return Number.isInteger(number) && number >= 1 && number <= 5 && r >= 0 ? r * 5 + number : null; // null = belum bisa ditentukan
}
export const regionOfString = (n) => REGIONS[Math.floor((n - 1) / 5)];
export const numberOfString = (n) => ((n - 1) % 5) + 1;
// 'Ab' atau 'A.b' -> { code, hand, finger }. Tidak valid -> null.
export function parseFingering(code) {
  const m = /^([AB])\.?([a-e])$/.exec(code || '');
  return m ? { code: m[1] + m[2], hand: m[1], finger: m[2] } : null;
}

// Token notasi Cacarakan: angka 0-5 + penanda titik. "'" = 1 titik atas, "''" = 2 titik atas, "," = titik bawah. 0 = diam (tanpa titik).
// Titik -> wilayah mengikuti diagram pemetaan 20 senar (disampaikan pengguna, 25 Nov 2026):
//   titik bawah = high (1-5), tanpa titik = medium (6-10), 1 titik atas = low (11-15), 2 titik atas = lower (16-20).
export const DOT_REGION = { '': 'medium', "'": 'low', "''": 'lower', ',': 'high' };
export function parseToken(tok) {
  const m = /^([0-5])('{1,2}|,)?$/.exec(String(tok).trim()); if (!m) return null;
  const mark = m[2] || '', n = +m[1];
  if (n === 0) return mark ? null : { rest: true, number: 0, dotsAbove: 0, dotsBelow: 0, region: null, stringNumber: null };
  const region = DOT_REGION[mark];
  return { rest: false, number: n, dotsAbove: mark.startsWith("'") ? mark.length : 0, dotsBelow: mark === ',' ? 1 : 0, region, stringNumber: stringFor(n, region) };
}

// Satu ruas (birama) dalam teks ringkas -> daftar ketuk. "0 1' [2' 3'] [4:2 3 2]": spasi = ketuk baru; [ ... ] = satu ketuk dibagi; ":w" = bobot durasi.
export function parseBarString(str) {
  const groups = [], re = /\[([^\]]+)\]|(\S+)/g; let m;
  while ((m = re.exec(str))) {
    groups.push((m[1] ? m[1].trim().split(/\s+/) : [m[2]]).map((t) => {
      const [tok, w] = t.split(':'), p = parseToken(tok);
      if (!p) throw new Error(`token "${tok}" tidak dikenal`);
      return { ...p, token: tok, weight: w ? +w : 1 };
    }));
  }
  return groups;
}
