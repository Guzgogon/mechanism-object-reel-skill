# Blender MCP — Pemeriksaan Awal

Script `gear_pump_scene.py` **belum dijalankan di Blender** dalam lingkungan ini. Berikut pemeriksaan statis dan hal yang paling mungkin perlu disesuaikan setelah percobaan pertama.

## Yang sudah diperiksa secara statis

- Collection baru bernama `MECH_GEAR_PUMP`; objek pengguna tidak dihapus.
- Semua objek baru ditempatkan ke collection tersebut.
- Gear dibangun di bidang XZ dan dianimasikan pada sumbu Y.
- Dua gear berputar berlawanan arah dengan keyframe frame 1 dan 97.
- Frame akhir aktif 96, sehingga frame 97 tidak ikut render dan loop tidak berkedip.
- Kamera diarahkan dengan `to_track_quat("-Z", "Y")`.
- Output memakai FFmpeg/H.264 dan folder `renders/`.
- Render tidak dijalankan otomatis.

## Yang perlu dicek setelah Run Script

1. **Framing kamera.** Objek mungkin terlalu besar atau terlalu kecil pada aspect 9:16. Sesuaikan `cam.location`, `cam_data.lens`, dan target.
2. **Kontak gigi.** Jarak poros 0,96 dengan tip radius 0,52 membuat gigi saling masuk sedikit. Periksa apakah kontaknya terlihat wajar; sesuaikan `gear_left/right` location atau radius.
3. **Urutan gigi kanan.** Offset 15 derajat dipakai agar gigi tidak bertabrakan; ini mungkin perlu disetel setelah inspeksi frame.
4. **Transparansi backplate.** EEVEE dapat menampilkan urutan transparansi yang berbeda. Jika material frosted mengganggu, turunkan alpha atau ganti menjadi material solid.
5. **Pegboard.** Jumlah objek kecil cukup banyak. Jika viewport berat, kurangi loop `Peg_`.
6. **Flow curve.** Garis aliran bersifat konseptual dan belum mengikuti volume gigi secara presisi.
7. **Pencahayaan.** Exposure dapat berubah antarversi Blender. Periksa still sebelum animasi.
8. **Color management.** `AgX` tidak tersedia pada versi lama; blok `try` akan mempertahankan pengaturan default.
9. **Font.** Tidak ada teks 3D dalam scene; judul dan subtitle memang disiapkan untuk editor.
10. **Engine.** Nama engine EEVEE berubah pada beberapa versi; blok `try` memilih nama yang tersedia.

## Cara meminta MCP memperbaikinya

Gunakan perintah spesifik, misalnya:

```text
Periksa scene MECH_GEAR_PUMP.
Render frame 1, 24, 48, 72, dan 96 pada 540×960.
Bandingkan framing dan kontak gigi.
Jangan ubah objek selain collection ini.
Laporkan masalah sebelum melakukan render animasi penuh.
```

```text
Objek terpotong di sisi kiri frame.
Geser kamera atau ubah lensa tanpa mengubah geometri.
Render still baru dan tunjukkan hasilnya.
```

## Ekspektasi hasil

Scene ini adalah **blokout 3D**, bukan replika persis video referensi. Setelah lolos pemeriksaan, tingkatkan bertahap:

- bevel dan material yang lebih halus,
- bayangan kontak,
- motion blur tipis,
- aliran partikel,
- refleksi lembut,
- detail kabel dan flange,
- typography di editor.

Jangan menambah detail sebelum gerak dan framing disetujui.
