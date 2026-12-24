# Three.js — disimpan lokal

| | |
|---|---|
| Berkas | `three.module.min.js` |
| Versi | **0.160.0** (dipatok) |
| Sumber | https://unpkg.com/three@0.160.0/build/three.module.min.js |
| Lisensi | MIT — © three.js authors, https://github.com/mrdoob/three.js/blob/dev/LICENSE |
| Ukuran | 655 KB |

## Kenapa disimpan, bukan CDN

Kalau halaman mengambil Three.js dari CDN:

- versi bisa berubah tanpa Anda menyentuhnya (`@0.160.0` aman, `@latest` tidak — tetapi alamat CDN sendiri bisa berubah struktur),
- halaman tidak bisa direkam saat jaringan lambat atau offline,
- hasil render bisa berbeda diam-diam antar sesi, padahal seluruh nilai di `main.js` dituning untuk satu versi.

Karena itu berkas ini disimpan di repo dan dipatok. Semua warna, gradasi toon, dan bayangan di studio diuji pada 0.160.0.

## Memperbarui versi

1. Unduh versi baru: `https://unpkg.com/three@<versi>/build/three.module.min.js`.
2. Ganti berkas ini, ubah nomor versi di tabel atas.
3. Buka studio dan periksa dengan `window.__engine(17)`: `frontOpacity` harus ≈ 0.16, `gearA` di `[0.55, 1.65, 0]`, `flowMode` bernilai `wrong` di 22 dan `right` di 33.
4. Kalau tampilan berubah (warna toon, bayangan, atau urutan material), periksa `README.md` bagian "Yang dijaga oleh kode ini" — jangan hanya menimpa versi lalu diam.

## Jangan diedit

Berkas ini hasil build pihak ketiga. Jangan diubah isinya; perubahan dilakukan di `main.js`.
