# Format repertoar skema 2.0 (berbasis ketukan)

Kode: `src/core/score.js` (kompilasi + validasi), `src/core/notation.js` (angka + wilayah -> nomor senar). Daftarkan JSON di `SCORES` pada `src/data/repertoires.js`.
Uji: `node --import ./tests/register.mjs tests/notation.test.mjs`

## Aturan yang sudah dikonfirmasi
- Birama 4/4. Setiap angka = 1 ketuk. Satu ketuk dapat dibagi 2, 3, atau 4 bagian sama panjang (garis setengah, sepertiga, seperempat).
- Angka 0 = diam 1 ketuk; ditulis `{ "type": "rest" }`, tidak berbunyi tetapi tetap memakai waktu.
- Wilayah nada eksplisit: `high` (senar 1-5), `medium` (6-10), `low` (11-15), `lower` (16-20). Nomor senar = (urutan wilayah x 5) + angka. Pengisi data menentukan wilayah dari diagram pemetaan, bukan dari konvensi titik.
- Kode penjarian: huruf kapital tangan (A kanan, B kiri) + huruf kecil jari (a-e). `"Ab"` atau `"A.b"`.
- Tempo belum ditetapkan: `metadata.tempoBpm` = `null`. Tempo simulasi dipilih pengguna dan terpisah dari tempo asli.
- Tanda ulang tidak ditambahkan otomatis; hanya bila ada di `repeats`.

## Bentuk
```json
{
  "schemaVersion": "2.0", "id": "kode-unik", "title": "Judul", "status": "perlu-validasi",
  "metadata": { "tempoBpm": null, "timeSignature": "4/4", "source": "halaman diktat" },
  "measures": [
    { "bar": 1, "beats": [
      [ { "type": "note", "notes": [ { "number": 1, "region": "high", "fingering": "Ab", "technique": null } ] } ],
      [ { "type": "note", "notes": [ { "number": 2, "region": "high", "fingering": "Ab" } ] },
        { "type": "note", "notes": [ { "number": 3, "region": "high", "fingering": "Ab" } ] } ],
      [ { "type": "rest" } ],
      [ { "type": "rest" } ]
    ] }
  ]
}
```
- `beats[k]` = ketuk ke-(k+1) dalam birama (4 ketuk). Isinya 1-4 item: 1 item = 1 ketuk, 2 item = 1/2 ketuk masing-masing, dst.
- `notes` dengan lebih dari satu elemen = petikan simultan.
- `region: null` atau `fingering: null` = belum dikonfirmasi. Petikan tanpa wilayah tidak punya nomor senar dan membuat repertoar tidak dapat diputar (tidak ada data sebagian yang dimainkan diam-diam).
- `status` per item/birama/skor: `perlu-validasi` atau `terkonfirmasi`.
- Birama tidak 4 ketuk: tambahkan `"pickup": true` pada birama (hanya peringatan).

## Tangan dan jari
Tiap event menyimpan `fingering` (`code`, `hand`, `finger`) dan `technique`; semuanya ikut dipancarkan ke bus saat petikan. Belum ada tangan 3D yang ditampilkan; di panel hanya kode teks kecil (mis. Ab) pada blok event.

## Tambahan (v0.9)
- `measures[].voices: [{ beats: [...] }, ...]` = beberapa suara (mis. B.b dan A.b) pada birama yang sama; semuanya mulai di awal birama. Dipakai Cacarakan.
- `item.weight` (bulat >= 1) = bobot dalam satu ketuk, jumlah per ketuk <= 4. `[2,1,1]` = 1/2 + 1/4 + 1/4. Tanpa weight: dibagi sama.
- `bar: 0` + `pickup: true` = anakrusis.
- `notes[].dotsAbove` dibawa ke event untuk tampilan.
- Teks ringkas untuk data Cacarakan (src/core/notation.js `parseBarString`): `0 1' [2' 3'] [4:2 3 2] 5,` (spasi = ketuk baru; `'` titik atas; `,` titik bawah; `[ ]` satu ketuk dibagi; `:w` bobot).
