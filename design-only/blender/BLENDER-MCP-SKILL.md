---
name: mechanism-blender-mcp
description: Skill untuk agen AI yang terhubung ke Blender melalui MCP. Membangun, memeriksa, menganimasikan, dan merender video mekanisme atau benda secara bertahap. Menekankan blokout, konsistensi geometri, preview viewport, render aman, serta hasil .blend dan MP4 yang dapat diperiksa.
---

# Mechanism Blender MCP

## Tujuan

Gunakan Blender melalui MCP untuk membuat scene mekanisme yang dapat diperiksa dan dirender, bukan hanya mendeskripsikan scene.

Fokus pada mesin, benda, potongan, exploded view, siklus gerak, dan aliran yang dapat divisualkan. Jangan menambahkan karakter.

## Alat MCP yang mungkin tersedia

Nama alat bergantung pada server. Untuk `mcp-for-blender`, alat utama meliputi:

- `get_scene_info`
- `execute_blender_code`
- `look`
- `render_cloud`
- pencarian/impor aset bila diaktifkan

Jika nama alat berbeda, gunakan fungsi yang setara. Jangan mengarang nama alat yang tidak tersedia.

## Aturan keselamatan

1. **Simpan scene sebelum perubahan besar.** Minta pengguna menyimpan atau buat salinan dengan nama baru.
2. **Jangan menjalankan kode destruktif** seperti menghapus seluruh scene, mengubah path sistem, atau menginstal paket tanpa izin.
3. **Jangan mengunggah scene atau aset ke layanan berbayar** tanpa persetujuan eksplisit mengenai biaya.
4. **Jangan mengekspos server Blender ke internet.** Socket add-on tidak memiliki autentikasi.
5. **Jangan menaruh token/API key di dalam file .blend atau kode yang dibagikan.**
6. **Jangan mengklaim render selesai** sebelum alat mengembalikan file atau status sukses.

## Alur kerja wajib

### 1. Audit scene

Panggil `get_scene_info`. Catat:

- unit dan skala,
- kamera aktif,
- object utama,
- material yang sudah ada,
- frame rate dan durasi,
- output render.

Jika scene berisi pekerjaan pengguna, jangan menghapusnya. Buat collection baru, misalnya `MECH_DEMO`.

### 2. Tulis spesifikasi mekanisme

Sebelum kode, tentukan:

```text
Objek:
Pertanyaan:
Input:
Output:
Komponen aktif:
Komponen statis:
Arah gerak:
Durasi siklus:
Kamera:
Gaya visual:
Penyederhanaan:
```

Maksimal 5 komponen yang terlihat bergerak. Sembunyikan bagian pendukung.

### 3. Blokout abu-abu

Bangun versi sederhana terlebih dahulu:

- skala nyata atau skala scene yang konsisten,
- silinder/primitif untuk bagian utama,
- kamera dan framing,
- satu siklus gerak,
- tanpa material detail.

Gunakan `look` dengan view `viewport` atau `camera` sebelum menambah detail.

Kriteria lulus blokout:

- objek berada dalam frame dengan ruang untuk judul,
- komponen tidak saling menembus,
- arah gerak terbaca,
- siluet objek langsung dikenali.

### 4. Kunci geometri

- Gunakan collection dan penamaan yang jelas.
- Terapkan rotasi/scale sebelum animasi bila perlu.
- Simpan ukuran, jumlah gigi/bilah, dan jarak poros sebagai parameter.
- Jangan mengubah topologi setelah animasi dikunci tanpa memeriksa ulang.
- Pastikan origin setiap bagian berada di poros atau sumbu gerak yang benar.

### 5. Material dan pencahayaan

Gunakan gaya yang dipilih pengguna:

- `Miniature studio`: meja kayu, mat teal, pegboard pastel, cahaya lembut.
- `Technical studio`: latar netral, logam presisi, aksen teal.
- `X-ray`: casing transparan, internal jelas.

Periksa hasil dengan `look` mode `rendered` atau render still kecil.

### 6. Animasi

- Animasi satu siklus lengkap.
- Frame awal dan akhir harus cocok untuk loop.
- Gunakan interpolasi linear untuk rotasi konstan; bezier untuk gerak yang melambat.
- Jangan membuat semua bagian bergerak hanya agar scene hidup.
- Periksa frame kunci dan frame tengah dengan `look` view `frames`.

Kriteria:

- tidak ada komponen yang melompat,
- tidak ada kontak yang hilang,
- tidak ada gerak terbalik,
- kecepatan konsisten dengan penjelasan.

### 7. Render uji

Sebelum animasi penuh:

1. Render satu still 1080×1920.
2. Periksa komposisi, eksposur, material, dan fokus.
3. Render 3–5 frame kunci.
4. Baru render animasi.

Jika render cloud berbayar, minta persetujuan jumlah frame, GPU, dan batas biaya.

### 8. Output

Hasilkan:

- file `.blend`,
- still preview,
- MP4 9:16,
- catatan frame rate, durasi, dan nama objek,
- daftar hal yang belum diverifikasi.

Jangan menambahkan judul/subtitle ke render 3D bila akan diedit terpisah. Render **clean plate** dengan ruang aman di atas dan bawah.

## Gaya prompt untuk agen MCP

Gunakan perintah yang dapat diverifikasi, bukan “buatkan video keren”:

```text
Buat scene gear pump sederhana dalam collection MECH_DEMO.
Gunakan dua gear 12 gigi, jarak poros 0,96 m, kamera three-quarter statis, meja kayu, mat teal, pegboard pastel.
Loop 96 frame pada 24 fps.
Tampilkan viewport setelah blokout, lalu render still 540×960 untuk persetujuan.
Jangan render animasi penuh sebelum saya setujui still.
```

```text
Periksa scene yang ada. Jangan hapus objek pengguna.
Tambahkan cutaway housing transparan pada objek Pump.
Pastikan gear tidak saling menembus selama satu siklus.
Tampilkan tiga frame: awal, tengah, akhir.
```

```text
Render animasi 96 frame 1080×1920 dengan EEVEE.
Simpan MP4 di folder renders.
Sebelum render, laporkan estimasi waktu dan ruang disk.
Jangan memakai layanan berbayar.
```

## QC

- [ ] Collection baru; scene pengguna tidak terhapus.
- [ ] Unit, skala, dan jarak poros konsisten.
- [ ] Kamera dan safe area untuk teks sudah benar.
- [ ] Jumlah komponen tidak berubah antar-frame.
- [ ] Tidak ada interpenetrasi yang tidak disengaja.
- [ ] Loop frame awal/akhir cocok.
- [ ] Material dan pencahayaan konsisten.
- [ ] Still diperiksa sebelum animasi penuh.
- [ ] Output dan biaya render disetujui.
- [ ] Belum ada klaim selesai tanpa file hasil.

## Batas FreeMilk

FreeMilk hanya dapat menambahkan MCP **remote HTTPS** melalui Integrations. `mcp-for-blender` resmi berjalan secara lokal melalui stdio dan terhubung ke socket Blender di localhost. Jangan mengekspos socket Blender langsung ke internet.

Jika pengguna memakai FreeMilk, gunakan skill ini untuk menyusun perintah dan scene, lalu jalankan melalui MCP client lokal yang tersambung ke Blender. Untuk integrasi langsung, diperlukan endpoint HTTPS yang aman dan dibatasi.
