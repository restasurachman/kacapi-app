// PlayingModeManager: aturan tangan/teknik per mode. Satu tempat untuk diubah.
import cfg from './strings.config.json';

// 01-12 nada tinggi, 13-20 bass (keputusan prompt Praktik). Ubah ke 14 bila pembagian 13/7 yang berlaku.
export const BASS_FROM = 13;
cfg.strings.forEach((s) => { s.group = s.id >= BASS_FROM ? 'bass' : 'string'; });

export const HAND_SIDE = { A: 'R', B: 'L' }; // A tangan kanan (sisi -Z, dekat tumpang sari), B tangan kiri
export const TECHNIQUES = ['sintreuk', 'toel', 'custom'];
// finger: null = jari dipilih otomatis bergantian. BELUM ADA konfigurasi jari per teknik yang disepakati;
// isi 'a'..'e' di sini setelah divalidasi dosen (mapping configuration, bukan hardcode di animasi).
export const TECHNIQUE_CONFIG = { sintreuk: { finger: null }, toel: { finger: null }, custom: { finger: null } };

// Random Practice: aturan tetap berdasarkan nomor senar.
export const RANDOM_RULE = { string: { hand: 'A', technique: 'sintreuk' }, bass: { hand: 'B', technique: 'toel' } };
export const resolveRandom = (id) => ({ ...RANDOM_RULE[id >= BASS_FROM ? 'bass' : 'string'] });

export const MODES = { random: 'Random Practice', repertoire: 'Repertoire Practice', quiz: 'Kuis' };
let mode = 'random';
export const getMode = () => mode;
export const setMode = (m) => { mode = m; };
