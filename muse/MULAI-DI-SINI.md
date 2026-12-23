# Mulai di Muse

## 1. Tempel prompt

Buka [MUSE-PROMPT.txt](MUSE-PROMPT.txt), salin **seluruh isinya**, lalu tempel ke kolom custom instruction, system prompt, atau skill di Muse.

Gunakan versi ini, bukan `MUSE-SKILL.md`, jika Muse memiliki batas panjang prompt. Isinya sudah diringkas untuk dipakai langsung.

## 2. Beri topik pertama

Contoh:

```text
Buat video 30 detik tentang cara kerja ratchet wrench.
Gunakan miniature studio, tanpa VO, subtitle bahasa Indonesia.
```

atau:

```text
Buat video 25 detik tanpa VO tentang bagaimana omni wheel bisa bergerak menyamping.
Fokus pada roller kecil dan arah putarannya.
```

Topik yang mudah untuk pengujian pertama:

- pulpen klik,
- gembok pin tumbler,
- ratchet wrench,
- aperture kamera,
- omni wheel,
- check valve,
- bantalan bola,
- waterpas.

## 3. Hasil yang seharusnya diberikan Muse

Jika Muse bisa membuat video:

- 5–6 klip pendek,
- satu aksi per klip,
- set dan objek konsisten,
- tanpa teks di dalam gambar,
- urutan hero → cutaway → input → transfer → output.

Jika Muse hanya bisa membuat gambar atau teks:

- enam prompt video,
- judul dan subtitle,
- urutan edit,
- catatan mekanisme.

## 4. Jika hasil pertama tidak konsisten

Gunakan koreksi spesifik, bukan "buat lebih bagus".

### Bentuk objek berubah

```text
Pertahankan bentuk objek yang sama seperti shot pertama.
Jumlah gigi, poros, dan posisi kamera tidak boleh berubah.
Hanya pawl yang bergerak; bagian lain statis.
```

### Gerak tidak masuk akal

```text
Hapus gerakan pada bagian yang tidak terhubung.
Tunjukkan satu rantai sebab-akibat saja: handle bergerak → pawl naik → gear terkunci.
```

### Terlalu banyak yang bergerak

```text
Buat satu aksi utama per shot.
Kunci kamera dan hentikan semua komponen lain kecuali yang digerakkan.
```

### Teks acak muncul

```text
Hapus semua tulisan dari gambar. Saya akan menambahkan judul dan subtitle di editor.
Sisakan ruang kosong di bagian atas dan bawah.
```

### Visual terlalu ramai

```text
Sederhanakan set: meja kayu, mat teal, pegboard pastel.
Hilangkan properti lain, partikel dekoratif, dan pantulan berlebihan.
```

### Mekanisme masih salah

Jangan memaksa model video. Ganti ke penjelasan yang lebih sederhana atau gunakan Blender untuk mengunci geometri. Skill Muse tidak dapat menjamin akurasi teknis yang belum dipahami oleh model.

## 5. Alur produksi akhir

1. Buat klip di Muse.
2. Pilih klip dengan bentuk objek paling konsisten.
3. Susun mengikuti urutan shot.
4. Tambahkan judul teal dan subtitle putih ber-outline hitam di editor.
5. Tambahkan panah atau label hanya jika gerak belum jelas.
6. Gunakan musik/SFX berlisensi atau milik sendiri.
7. Ekspor 1080×1920, lalu periksa di layar ponsel.

## Batas

Skill ini mengarahkan proses dan bahasa visual. Ia tidak menjamin Muse menghasilkan gerak teknik yang benar, teks yang rapi, atau bentuk objek yang identik. Untuk mekanisme yang harus presisi, gunakan jalur Blender.
