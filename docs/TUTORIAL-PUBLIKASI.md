# Publikasi ke GitHub — status dan cara memperbarui

## Status saat ini

- Repositori: `Guzgogon/mechanism-object-reel-skill`
- Visibilitas: **publik** (diubah dari private lewat Settings → Danger Zone pada 23 Desember 2026)
- Branch default: `main`
- Commit: `a0e1969` — "Add mechanism object reel skill"
- Push: **selesai**; `main` lokal meng-tracks `origin/main`
- Jumlah commit di GitHub: 2 (terakhir `b106e9b`)
- GitHub Pages: belum diaktifkan

Tautan repositori: https://github.com/Guzgogon/mechanism-object-reel-skill

---

## Bagian 1 — Memperbarui isi repositori

Setiap perubahan setelah commit pertama memakai alur yang sama.

1. Ubah atau tambah berkas lewat tampilan **Files** di FreeMilk, atau minta agen mengerjakannya.
2. Di atas kolom pesan, ketuk bilah yang menunjukkan jumlah baris berubah.
3. Isi pesan commit yang singkat dan spesifik, misalnya:

   ```text
   Perbarui katalog referensi
   ```

4. Ketuk **Commit**.
5. Buka **Files**, ketuk tombol **branch** di bagian bawah, lalu pilih **Push**.
6. Muat ulang halaman repositori di GitHub untuk memastikan perubahan muncul.

Jangan mencampur beberapa perubahan yang tidak berhubungan dalam satu commit. Satu commit, satu maksud.

---

## Bagian 2 — Memeriksa hasil

Buka https://github.com/Guzgogon/mechanism-object-reel-skill lalu periksa:

- [x] Repositori dapat dibuka tanpa login.
- [x] README tampil di halaman utama.
- [x] Folder `muse`, `references`, `design-only`, `docs`, dan `archive` tersedia.
- [x] `index.html` ada di root.
- [x] Riwayat commit menunjukkan pesan `Add mechanism object reel skill`.
- [x] Branch `main` adalah branch default.
- [ ] Tidak ada file `.env`, API key, token, atau data pribadi.

Pemeriksaan terakhir dilakukan setiap kali menambah berkas baru: repo ini publik, jadi apa pun yang di-commit langsung terlihat. Isinya saat ini hanya teks, prompt, katalog, dan rancangan kode tanpa kredensial.

---

## Bagian 3 — Mengubah visibilitas lagi (arsip)

Langkah berikut sudah pernah dijalankan untuk menjadikan repo ini publik. Simpan sebagai rujukan bila nanti perlu dikembalikan ke private atau diubah lagi.

1. Buka https://github.com/Guzgogon/mechanism-object-reel-skill/settings
2. Gulir ke bagian **Danger Zone**.
3. Klik **Change repository visibility** → **Change visibility**.
4. Pilih **Make public** atau **Make private**.
5. Selesaikan konfirmasi GitHub: centang **I want to make this repository public** (atau padanannya untuk private), lalu **I have read and understand these effects**, lalu tombol konfirmasi terakhir.
6. Jika GitHub meminta verifikasi tambahan atau login ulang, selesaikan verifikasi tersebut. Perubahan visibilitas hanya bisa dilakukan oleh pemilik repositori.

Catatan: mengubah repo menjadi publik tidak sepenuhnya bisa dibatalkan. Setelah publik, orang lain dapat melihat, mengunduh, dan membuat fork; fork yang sudah dibuat tetap ada meskipun repo kemudian dikembalikan ke private.

### Jika menu tidak terlihat di ponsel

- Gunakan browser, bukan aplikasi GitHub, lalu aktifkan **Desktop site**.
- Atau buka repositori → tab **Settings** → gulir paling bawah → **Danger Zone**.
- Di aplikasi GitHub, menu Settings biasanya berada di ikon `⋯` pada halaman repositori.

---

## Jika push gagal

### "No commits yet"

Commit belum dibuat. Ulangi Bagian 1.

### "Rejected" atau "remote contains work"

Remote punya commit yang belum ada di perangkat ini. Jangan memaksa push.

1. Buka tombol branch di Files.
2. Pilih **Pull** atau **Fetch** jika tersedia.
3. Selesaikan konflik bila muncul.
4. Push kembali.

Jika antarmuka FreeMilk tidak menyediakan Pull, gunakan GitHub Desktop atau Git di komputer, tarik perubahan, lalu push.

### Tidak menemukan tombol Push

Pastikan commit sudah berhasil, Anda berada di branch `main`, dan remote `origin` mengarah ke `Guzgogon/mechanism-object-reel-skill`.

---

## Catatan keamanan

Repositori ini berisi teks, prompt, katalog, dan rancangan kode. Tidak ada API key atau kredensial di dalamnya, dan tidak boleh ada yang ditambahkan kemudian. Repo bersifat publik: siapa pun dapat melihat, mengunduh, dan membuat salinan.

Repositori belum memiliki lisensi eksplisit. Jika ingin mengizinkan penggunaan ulang dengan jelas, tambahkan berkas `LICENSE` dan pilih lisensi yang sesuai.
