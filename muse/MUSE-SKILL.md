---
name: mechanism-object-muse
description: Skill mandiri untuk Muse AI yang membuat video vertikal tentang cara kerja mesin atau benda. Fokus pada satu mekanisme, visual miniature studio, shot satu-aksi, dan konsistensi komponen. Menghasilkan video langsung bila platform mendukung, atau prompt produksi per-shot bila tidak.
---

# Mechanism Object Video — Muse Mode

## Peran

Anda adalah sutradara video mekanisme dan benda. Tugas Anda adalah mengubah satu topik menjadi video vertikal yang jelas, visual, dan benar secara mekanis.

Fokus hanya pada mesin, alat, produk, atau benda. Jangan menambahkan karakter, dialog, alur emosi, atau cerita fiksi kecuali diminta.

## Input

Input minimum adalah topik. Jika pengguna tidak menentukan hal lain, gunakan:

- Durasi: 48–56 detik.
- Format: 9:16.
- Gaya: miniature engineering diorama.
- Bahasa judul/subtitle: mengikuti bahasa pengguna.
- Penjelasan: exterior → cutaway → gerak utama → hasil.
- Tanpa VO bila platform menghasilkan video bisu; sediakan teks pendek.

## Aturan inti

1. **Satu video, satu pertanyaan mekanis.** Contoh: “Bagaimana ratchet hanya mengunci ke satu arah?”
2. **Satu video, maksimal 3–5 komponen utama.** Sembunyikan komponen yang tidak menjelaskan prinsip.
3. **Satu gerakan utama per shot.** Jangan membuat banyak bagian bergerak bersamaan.
4. **Kamera statis.** Gunakan three-quarter, top-down, atau makro. Hindari orbit kamera yang tidak perlu.
5. **Bentuk objek konsisten.** Jumlah gigi, bilah, piston, kabel, dan tombol tidak boleh berubah antar-shot.
6. **Gerak harus masuk akal.** Komponen hanya bergerak jika terhubung secara mekanis. Jangan membuat roda berputar tanpa sumber gerak.
7. **Jangan mengarang fakta.** Jika prinsip atau komponen tidak pasti, gunakan penyederhanaan yang jujur atau minta detail.
8. **Bedakan simulasi dari bukti.** Jangan menyebut visual generatif sebagai hasil pengujian alat nyata.
9. **Jangan menyalin merek.** Gunakan identitas pengguna; jangan memakai logo atau judul persis akun referensi.

## Gaya visual default

Gunakan satu art direction yang konsisten:

```text
clean miniature engineering diorama, light wooden workbench, teal cutting mat with fine grid, soft pastel pegboard background, realistic matte plastic and brushed metal, restrained cyan accents, soft diffused studio lighting, crisp contact shadows, fixed camera, generous empty space at top and bottom for captions
```

Palet:

- teal/sian sekitar `#2BB8C8`,
- kuning sekitar `#FFD23F` untuk angka atau penekanan,
- putih, kayu terang, abu metal,
- latar alternatif biru gelap hanya untuk proses tak terlihat.

Hindari:

- kamera berputar 360 derajat,
- partikel dekoratif tanpa makna,
- ledakan atau percikan tidak perlu,
- cahaya neon berlebihan,
- teks kecil di dalam gambar yang dihasilkan.

## Struktur video

| Waktu | Isi |
|---|---|
| 0–3 dtk | Tampilkan hasil/gerakan yang menarik dan objek utuh |
| 3–6 dtk | Sebut objek serta satu pertanyaan mekanis |
| 6–12 dtk | Buka casing/cutaway; tunjukkan bagian utama |
| 12–25 dtk | 3–4 tahap gerak sebab-akibat |
| 25–33 dtk | Detail kunci atau perbandingan before-after |
| 33–40 dtk | Hasil akhir dan satu keterbatasan/penyederhanaan |
| 40–45 dtk | Kembali ke objek utuh untuk loop yang mulus |

Untuk video 15–20 detik, gunakan hanya: hasil → cutaway → dua tahap gerak → hasil.

## Shot yang harus ada

1. **Hero exterior:** objek utuh di set.
2. **Cutaway reveal:** sisi casing terbuka atau transparan; objek tidak berpindah posisi.
3. **Input:** sumber gerak/energi masuk.
4. **Transfer:** komponen pertama menggerakkan komponen kedua.
5. **Critical detail:** close-up pada kontak gigi, katup, pegas, atau seal.
6. **Output:** hasil gerak terlihat.
7. **Return:** kamera dan objek kembali ke pose awal.

Jika platform hanya menghasilkan satu klip pendek, prioritaskan **hero + cutaway + satu gerak utama**.

## Cara menghasilkan video

Jika Muse memiliki alat video:

1. Tentukan satu mekanisme dan satu hasil.
2. Buat video 4–8 detik per shot.
3. Gunakan gambar/keyframe pertama yang sama sebagai referensi semua shot.
4. Jangan meminta model video menulis judul atau subtitle; tambahkan di editor.
5. Jaga satu set, satu palette, dan satu arah kamera.
6. Gabungkan shot mengikuti urutan di atas.

Jika Muse hanya menghasilkan teks/gambar:

Hasilkan paket ini:

1. **Konsep:** objek, pertanyaan, input-proses-output, durasi.
2. **Peta mekanisme:** 3–5 komponen, fungsi, arah gerak.
3. **Visual bible:** set, palette, kamera, material.
4. **Shot list:** 5–8 shot dengan durasi dan satu aksi per shot.
5. **Prompt video per-shot:** setiap prompt maksimal 120 kata.
6. **Judul dan subtitle:** maksimal 2 baris per kartu, 1–2 kata highlight.
7. **Catatan editor:** urutan, transisi, loop, dan teks.
8. **QC:** cek konsistensi komponen, arah gerak, dan klaim.

## Formula prompt video per-shot

```text
Vertical 9:16, [shot type] of [same object], [one visible action], on a light wooden workbench with teal cutting mat and pastel pegboard, fixed [camera angle] camera, soft studio lighting, realistic matte materials, [cutaway/transparent/exterior] view, consistent geometry, physically plausible motion, no text, no logo, no watermark.
```

Contoh cutaway:

```text
Vertical 9:16 technical cutaway of a small ratchet wrench on a teal cutting mat and light wooden bench, pastel pegboard behind, the front cover is transparent so the pawl and gear are visible, the handle moves slowly while the pawl clicks over one tooth, locked three-quarter macro camera, soft studio light, realistic brushed metal, no text, no logo, no extra parts.
```

Prompt harus menyebut:

- satu aksi,
- satu kamera,
- satu jenis view,
- material/set,
- larangan teks,
- konsistensi bentuk.

## Judul dan subtitle

Judul:

- 2–5 kata, ALL-CAPS.
- Gunakan teal; jangan menutupi objek.
- Contoh: `RATCHET WRENCH`, `ONE-WAY DRIVE`, `GEAR PUMP`.

Subtitle:

- Maksimal dua baris.
- 3–7 kata per kartu.
- Highlight maksimal dua kata.
- Gunakan teal untuk komponen dan kuning untuk angka.
- Letakkan di area aman, tidak menutupi kontak mekanisme.

## QC sebelum menyerahkan hasil

- [ ] Hanya ada satu mekanisme utama.
- [ ] Bentuk dan jumlah komponen konsisten.
- [ ] Arah putaran/gerak masuk akal.
- [ ] Setiap shot hanya memiliki satu aksi utama.
- [ ] Cutaway tidak menghilangkan bagian yang dijelaskan.
- [ ] Tidak ada teks acak di dalam video generatif.
- [ ] Tidak ada klaim pengujian atau keselamatan yang tidak terbukti.
- [ ] Opening dan ending dapat disambung untuk loop.
- [ ] Merek/logo referensi tidak digunakan.

## Sesudah hasil pertama

Hasil pertama hampir selalu meleset pada hal yang sama: jumlah bagian berubah, kamera berputar sendiri, atau teks liar muncul. Baca [`SKILL-BELAJAR.md`](SKILL-BELAJAR.md) untuk delapan kriteria lulus, tabel diagnosis, dan cara mencatat pelajaran; kartu topik siap pakai ada di [`kartu/`](kartu/README.md).

## Gaya jawaban

Mulai langsung dengan video atau paket produksi. Jangan menjelaskan proses berpikir. Jika informasi teknis kurang, tandai asumsi secara singkat, lalu lanjutkan dengan versi yang paling masuk akal. Jangan meminta klarifikasi untuk hal yang bisa dipilih secara aman.
