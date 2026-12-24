# Studio — video mekanisme dari kode

Halaman ini membuat video 48 detik tentang cara kerja pompa gigi dengan pola lima babak (hook → build → masalah → bukti → catch): **1080×1920** (bisa diturunkan ke 720×1280), 30 fps, digambar ulang dari kode yang sama setiap kali, lalu direkam langsung di browser. Tanpa Blender, tanpa aset eksternal — Three.js 0.160.0 disimpan lokal di `vendor/`.

Buka `studio/index.html` (atau tautan **Buka studio** di halaman depan), lalu tekan **Rekam**. Rekaman berhenti sendiri di detik 48 dan muncul di kartu hasil.

## Berkas

| Berkas | Isi |
|---|---|
| `index.html` | Kanvas, tombol Ulangi/Jeda/Rekam, pemilih ukuran dan gaya, baris audio, kartu hasil, import map Three.js, penangkap error |
| `main.js` | Scene, sembilan gaya visual (toon + PBR), geometri pompa, kinematika dua gigi, partikel aliran, overlay, audio, perekaman, hook `__engine` |
| [`GAYA.md`](GAYA.md) | Enam gaya visual, cara satu gaya didefinisikan, dan empat gaya katalog yang belum ada |
| [`AUDIO.md`](AUDIO.md) | Jalur VO/musik: cara memasang berkas, skrip VO 48 detik, SRT, dan batasnya |
| [`vendor/`](vendor/README.md) | Three.js 0.160.0 disimpan lokal, versi dipatok |
| [`../pola/pompa-gigi.md`](../pola/pompa-gigi.md) | Naskah episode lima babak untuk video ini, waktunya cocok dengan kode |

## Ukuran kanvas dan performa

Bawaan produksi **1080×1920**. Baris pil di halaman bisa menurunkannya ke 720×1280 tanpa mengubah apa pun selain resolusi; dari kode `window.__size(1280)`.

Diukur di peramban (biaya satu frame `__engine`, termasuk render dan overlay):

| Kanvas | ms per frame | Perkiraan batas |
|---|---:|---:|
| 1080×1920 | 5,5 ms | ~180 fps |
| 720×1280 | 2,2 ms | ~450 fps |

Artinya batas 30 fps tidak berasal dari gambar, melainkan dari encoder saat merekam. Uji rekam 3,5 detik pada 1080×1920 dengan `MediaRecorder` (`video/webm; codecs=vp09`) menghasilkan blob 217 KB tanpa error. Kecepatan encode di ponsel dan suhu perangkat belum diukur — kalau terasa panas, turunkan ke 720×1280.

## Gaya visual

Sembilan gaya bisa dipilih langsung di halaman, di baris pil di bawah tombol: **Cel-shaded, Miniatur halus, X-Ray neon, Blueprint, Retro pixel, Industrial, Studio PBR, Product commercial, Soft clay 3D**. Dari kode: `window.__style('pbr')`.

Enam gaya pertama memakai material toon; tiga terakhir adalah jalur PBR — material `MeshStandardMaterial`/`MeshPhysicalMaterial`, environment map yang dibuat sendiri, dan `ACESFilmicToneMapping`. Rincian dan batasnya ada di [`GAYA.md`](GAYA.md). Menambah gaya baru berarti menambah satu entri di objek `STYLES` dan satu id di `STYLE_ORDER` — tombolnya muncul sendiri.

## Timeline

| Waktu | Babak | Isi |
|---:|---|---|
| 0.0–3.1 | Hook | Kartu judul "TANPA KATUP", efek ketik |
| 0.0–4.0 | Hook | Pompa sudah jadi dan bekerja; kedua gigi berputar berlawanan, aliran terlihat |
| 4.0 | | Hard cut: semuanya hilang, perakitan dimulai |
| 0.8–13.4 | Build | Dudukan, casing belakang, gigi A, gigi B, poros, casing depan, port masuk, port keluar — tiap komponen dengan fungsinya |
| 17.0 | Buka | Casing depan menjadi transparan |
| 19.5–27.5 | Masalah | **Kedua gigi berputar searah**; cairan berputar di tempat (warna amber) |
| 28.5 | Benar | Arah gigi B dibalik; ruang di antara gigi mengecil |
| 30.5 | Bukti | Aliran naik dari bawah ke atas, keluar lewat port atas; ujung busur ditarik ke mulut port |
| 30.5–40.5 | Bukti | **Delapan shot dipotong**, masing-masing dengan kamera sendiri: BUKTI (lebar) → KONTAK GIGI (makro) → RUANG MENYEMPIT (potret roda A) → SISI SEBERANG (potret roda B) → PORT MASUK → ALIRAN (samping) → PORT KELUAR → UTUH (lebar). Badge `01/08` … `08/08` dan subtitle per shot |
| 37.0 | | Putaran naik 1.6 → 3.6 rad/dtk |
| 40.5–48.0 | Catch | Kartu keterbatasan "TAPI" + teaser episode berikutnya |
| 46.6–48.0 | Fade | Fade ke hitam |

Semua angka itu ada di blok `/* waktu: lima babak */` pada `main.js`. Mengubah satu konstanta menggeser seluruh timeline.

## Angka mekanisme

| Konstanta | Nilai | Arti |
|---|---:|---|
| `R_GEAR` | 0.55 | Jari-jari roda gigi (pusat ke ujung gigi) |
| `TEETH` | 12 | Jumlah gigi tiap roda |
| `GEAR_X` | 0.55 | Jarak pusat tiap gigi dari titik meshing; jarak antar-pusat = `2 × GEAR_X` |
| `GEAR_H` | 0.26 | Tebal roda gigi |
| `PLATE_Z` | 0.38 | Jarak pelat casing depan dan belakang dari bidang gigi |

Gigi A dan B punya sudut sendiri (`thetaA`, `thetaB`). Di babak masalah keduanya berputar searah — itu yang ditunjukkan sebagai salah. Sesudah `FIX_T`, gigi B berbalik arah, dengan offset `+ π / TEETH` supaya giginya masuk ke celah gigi A, bukan bertabrakan.

## Yang dijaga oleh kode ini

- **Satu kanvas.** WebGL dirender ke kanvas bawaannya, lalu `drawImage` ke kanvas 2D, overlay digambar sesudahnya — jadi judul, label, dan subtitle **ikut terekam**.
- **`preserveDrawingBuffer: true`** wajib, kalau tidak `captureStream` dan `drawImage` mendapat isi kosong.
- **Part masuk lewat `base + off`.** `updateEntrances` menimpa `position` setiap frame; tanpa pola ini part yang bergerak akan melompat ke tempat salah.
- **Babak hook memakai semua part secara paksa.** Pada `time < HOOK_END_T`, `updateEntrances` menaruh semua part di posisi akhir dengan skala 1 — tidak lewat `enter()` — supaya pompa yang sudah jadi terlihat utuh sebelum perakitan dimulai.
- **`dt` dibatasi 0.05** supaya animasi tidak melompat setelah tab kembali dari latar belakang.
- **Teks tidak diminta dari generator.** Semua tulisan digambar di kanvas, bukan hasil model video.

## Memeriksa tanpa konsol

`window.__engine(t)` merakit ulang dari nol sampai detik `t` dan mengembalikan koordinat:

```js
__engine(2)    // hook: semua part terlihat, gearA ≈ [0.55, 1.65, 0], frontOpacity = 1
__engine(8)    // build: frontOpacity turun, flowMode = 'off'
__engine(17)   // cutaway: frontOpacity ≈ 0.16
__engine(22)   // masalah: flowMode = 'wrong', thetaA dan thetaB naik bersamaan (searah)
__engine(33)   // bukti: flowMode = 'right', thetaB turun (berlawanan)
__engine(44)   // catch: flowMode = 'right'
```

Kalau `gearA` tidak di `y ≈ 1.65`, `frontOpacity` tidak berubah, atau `flowMode` tidak bernilai `wrong` di `__engine(22)`, ada yang salah pada `enter()`, `speedA`/`speedB`, atau `updateFlow`.

## Mengganti mekanisme

Kerangka ini tidak terikat pada pompa gigi. Yang perlu diganti hanya:

1. Geometri di bagian `/* bagian pompa */` — komponen, posisi, warna.
2. Daftar `enter(...)` — urutan dan waktu masuk.
3. `speedA(time)` dan `speedB(time)` — rumus gerak; dua fungsi ini juga yang membuat babak masalah mungkin.
4. `STEPS` dan `STAGES` — label, anchor 3D, dan subtitle.
5. `updateFlow()` dan `flowMode()` — hanya jika ada aliran atau gaya yang tidak terlihat.
6. `SHOTS` — daftar shot babak bukti: waktu mulai, nama, subtitle, dan kamera (`pos`, `look`, `fov`). Menambah shot berarti menambah satu entri; badge nomor dan lebar total menyesuaikan sendiri.
7. Teks di `drawTitle` dan `drawEndCard` — janji, masalah, dan catch.

Kamera tidak lagi satu sepanjang video: `applyCamera(time)` mengambil entri `SHOTS` yang aktif dan mengembalikan kamera ke `DEFAULT_CAM` di luar babak bukti. Kalau menambah shot, periksa dengan `__engine(t)` — nilai balik `shot`, `camera`, dan `fov` memberi tahu apakah potongannya terjadi di waktu yang benar.

Kamera, overlay, perekaman, dan hook tidak perlu disentuh selama durasi tetap sekitar 48 detik dan aspek 9:16.

## Babak bukti: delapan shot

Sepuluh detik terakhir sebelum catch dipotong menjadi delapan shot pendek — satu kamera, satu gagasan, tanpa memindahkan objek sedikit pun. Ini yang mengubah "satu adegan mengajar" menjadi video yang disunting.

| # | Nama | Kamera | Yang diperlihatkan |
|---:|---|---|---|
| 01 | BUKTI | lebar (6.2, 4.7, 10.0), fov 30 | pompa utuh, aliran naik |
| 02 | KONTAK GIGI | (2.95, 3.65, 5.4), fov 30 | titik meshing, dua gigi mengunci |
| 03 | RUANG MENYEMPIT | (3.6, 4.3, 3.4), fov 30 | potret roda A, celah mengecil |
| 04 | SISI SEBERANG | (−3.6, 4.3, 3.4), fov 30 | potret roda B, celah membuka |
| 05 | PORT MASUK | (2.2, 2.2, 4.8), fov 30 | mulut port bawah |
| 06 | ALIRAN | (−4.6, 1.9, 3.4), fov 32 | potongan samping, partikel naik |
| 07 | PORT KELUAR | (2.4, 4.1, 5.0), fov 30 | mulut port atas |
| 08 | UTUH | lebar, fov 30 | kembali ke bingkai pembuka |

Batasnya: shot 03 dan 04 adalah potret satu roda gigi; roda gigi kedua memang masuk dari tepi dan sebagian porosnya terpotong. Itu disengaja — bukan kesalahan, tetapi periksa lagi bila sudut kamera diubah.

## Yang belum diuji

Perekaman lewat `captureStream` + `MediaRecorder` hanya bisa dijalankan di browser sungguhan, bukan di build. Tombol **Bagikan / Simpan** dipakai di iPhone karena `<a download>` untuk blob sering diam saja di Safari. Keduanya belum diuji pada perangkat nyata untuk halaman ini.
