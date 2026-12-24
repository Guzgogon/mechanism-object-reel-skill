# Mechanism Object Reel

Paket skill untuk membuat video vertikal tentang **cara kerja mesin, mekanisme, alat, atau benda**, dengan penekanan pada gerak yang masuk akal, cutaway, exploded view, dan konsistensi komponen.

Fokus utama paket ini adalah **Muse AI**. Rancangan Blender disertakan sebagai jalur produksi presisi, tetapi belum diuji dan belum terhubung.

## Mulai cepat — Muse

1. Buka [`muse/MUSE-PROMPT.txt`](muse/MUSE-PROMPT.txt).
2. Salin seluruh isinya.
3. Tempel ke custom instruction, system prompt, atau skill di Muse.
4. Beri topik.

Contoh:

```text
Buat video 30 detik tentang cara kerja ratchet wrench.
Gunakan miniature studio, tanpa VO, subtitle bahasa Indonesia.
```

Panduan koreksi hasil ada di [`muse/MULAI-DI-SINI.md`](muse/MULAI-DI-SINI.md).

## Isi repositori

| Path | Fungsi |
|---|---|
| [`index.html`](index.html) | Halaman ringkas paket skill (tanpa build) untuk dibuka di ponsel |
| [`studio/`](studio/README.md) | Studio video: pompa gigi 48 detik, 1080×1920, pola lima babak, direkam di browser |
| [`studio/GAYA.md`](studio/GAYA.md) | Sembilan gaya visual studio, jalur PBR, cara menambah gaya baru |
| [`studio/AUDIO.md`](studio/AUDIO.md) | Jalur VO/musik, skrip VO 48 detik, subtitle SRT |
| [`studio/vendor/`](studio/vendor/README.md) | Three.js 0.160.0 disimpan lokal, versi dipatok |
| [`SKILL.md`](SKILL.md) | Skill utama untuk agen yang membuat paket produksi mekanisme |
| [`muse/MUSE-PROMPT.txt`](muse/MUSE-PROMPT.txt) | Prompt ringkas siap tempel ke Muse |
| [`muse/MUSE-SKILL.md`](muse/MUSE-SKILL.md) | Versi skill Muse yang lebih lengkap |
| [`muse/MULAI-DI-SINI.md`](muse/MULAI-DI-SINI.md) | Alur uji dan cara mengoreksi hasil |
| [`muse/SKILL-BELAJAR.md`](muse/SKILL-BELAJAR.md) | Lapisan belajar: delapan kriteria lulus, tabel diagnosis, cara menaikkan koreksi menjadi aturan |
| [`muse/PELAJARAN.md`](muse/PELAJARAN.md) | Catatan kegagalan yang sudah tercatat, dengan status dugaan/terbukti |
| [`muse/kartu/`](muse/kartu/README.md) | Kartu topik siap pakai: ratchet wrench, gembok pin tumbler, gear pump |
| [`pola/`](pola/TEMPLAT-EPISODE.md) | Templat episode lima babak + contoh pompa gigi (janji, rantai masalah, kegagalan, catch) |
| [`references/KATALOG-REFERENSI.md`](references/KATALOG-REFERENSI.md) | 100 ide video, bentuk visual, gaya, dan format |
| [`references/BEDAH-REFERENSI.md`](references/BEDAH-REFERENSI.md) | Bedah struktur Reels referensi dan batas pengamatan |
| [`design-only/blender/`](design-only/blender) | Rancangan MCP Blender, setup, dan scene gear pump |
| [`archive/micro-build/`](archive/micro-build) | Versi awal skill bergaya micro-build |

## Prinsip yang dipakai

- Satu video, satu pertanyaan mekanis.
- Input → proses → output yang jelas.
- Maksimal 3–5 komponen utama.
- Satu aksi utama per shot.
- Kamera statis dan orientasi yang mudah diikuti.
- Bentuk, jumlah bagian, dan arah gerak konsisten.
- Teks dan subtitle ditambahkan di editor, bukan dibakar ke render.
- Visual generatif tidak diklaim sebagai bukti pengujian fisik.
- Merek dan aset referensi tidak disalin.

## Status

- **Muse:** prompt siap dipakai, tetapi belum diuji dengan akun Muse tertentu.
- **Blender:** rancangan dan scene contoh tersedia; script belum dijalankan di Blender.
- **Referensi:** tujuh Reel publik diamati melalui transkrip, metadata, dan sampel frame; audio tidak didengar langsung.

## Catatan

Repositori ini tidak berafiliasi dengan akun Instagram yang dianalisis, Muse AI, Blender Foundation, atau proyek `mcp-for-blender`.
