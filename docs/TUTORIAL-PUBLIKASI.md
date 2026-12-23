# Tutorial Publikasi ke GitHub

Status awal:

- Repositori: `Guzgogon/mechanism-object-reel-skill`
- Visibilitas: **private**
- Isi proyek: sudah siap
- Commit: **belum ada**
- Push: **belum dilakukan**

Selesaikan dengan urutan berikut.

---

## Bagian 1 — Ubah repositori menjadi publik

1. Buka tautan ini di browser dan pastikan Anda masuk sebagai **Guzgogon**:

   https://github.com/Guzgogon/mechanism-object-reel-skill/settings

2. Di halaman Settings, cari bagian **Danger Zone**.
3. Klik **Change repository visibility**.
4. Pilih **Change visibility**.
5. Pilih **Make public**.
6. GitHub akan meminta konfirmasi. Ketik nama repositori yang diminta. Jika kolomnya meminta nama singkat, gunakan:

   ```text
   mechanism-object-reel-skill
   ```

   Jika kolomnya meminta nama lengkap, gunakan:

   ```text
   Guzgogon/mechanism-object-reel-skill
   ```

7. Centang pernyataan bahwa Anda memahami konsekuensinya.
8. Klik tombol konfirmasi **I understand, make this repository public**.

Jika GitHub meminta verifikasi tambahan atau login ulang, selesaikan verifikasi tersebut. Perubahan visibilitas hanya bisa dilakukan oleh pemilik repositori.

### Jika menu tidak terlihat di ponsel

- Gunakan browser, bukan aplikasi GitHub, lalu aktifkan **Desktop site**.
- Atau buka repositori → tab **Settings** → gulir paling bawah → **Danger Zone**.
- Di aplikasi GitHub, menu Settings biasanya berada di ikon `⋯` pada halaman repositori.

---

## Bagian 2 — Commit dari FreeMilk

Repositori yang publik tetapi belum memiliki commit akan tetap terlihat kosong.

1. Kembali ke chat proyek **Mechanism Object Reel** di FreeMilk.
2. Di atas kolom pesan, cari bilah yang menunjukkan jumlah baris berubah.
3. Ketuk bilah tersebut untuk membuka layar **Commit**.
4. Isi pesan commit:

   ```text
   Add mechanism object reel skill
   ```

5. Deskripsi tambahan bersifat opsional. Contoh:

   ```text
   Muse prompt, mechanism video skill, reference catalog, and Blender design notes.
   ```

6. Ketuk **Commit**.

Jika bilah perubahan tidak terlihat, buka **Project Details** atau tampilan **Files** terlebih dahulu.

---

## Bagian 3 — Push ke GitHub

1. Setelah commit berhasil, buka tampilan **Files**.
2. Di bagian bawah, ketuk tombol **branch**.
3. Pilih **Push**.
4. Tunggu hingga proses selesai.
5. Buka repositori di GitHub dan muat ulang halaman.

Setelah halaman GitHub dimuat ulang, pastikan branch yang terlihat adalah `main` dan isi repositori sudah muncul. Jika halaman masih kosong, periksa kembali apakah commit sudah benar-benar dibuat di FreeMilk.

Repositori yang benar akan menampilkan:

```text
README.md
SKILL.md
muse/
references/
design-only/
archive/
```

---

## Bagian 4 — Periksa hasil

Buka:

https://github.com/Guzgogon/mechanism-object-reel-skill

Periksa:

- [ ] Repositori dapat dibuka tanpa login.
- [ ] README tampil di halaman utama.
- [ ] Folder `muse`, `references`, dan `design-only` tersedia.
- [ ] Tidak ada file `.env`, API key, token, atau data pribadi.
- [ ] Riwayat commit menunjukkan pesan `Add mechanism object reel skill`.
- [ ] Branch `main` adalah branch default.

---

## Jika push gagal

### “No commits yet”

Commit belum dibuat. Ulangi Bagian 2.

### “Rejected” atau “remote contains work”

Repositori mungkin memiliki commit awal dari GitHub. Jangan memaksa push. Lakukan sinkronisasi terlebih dahulu:

1. Buka tombol branch di Files.
2. Pilih **Pull** atau **Fetch** jika tersedia.
3. Selesaikan konflik bila muncul.
4. Push kembali.

Jika antarmuka FreeMilk tidak menyediakan Pull, gunakan GitHub Desktop atau Git di komputer, lalu tarik perubahan sebelum push.

### Tidak menemukan tombol Push

Pastikan:

- Commit sudah berhasil.
- Anda berada di branch `main`.
- Remote `origin` mengarah ke `Guzgogon/mechanism-object-reel-skill`.

---

## Catatan keamanan

Repositori ini berisi teks, prompt, katalog, dan rancangan kode. Tidak ada API key atau kredensial di dalamnya. Setelah repositori menjadi publik, siapa pun dapat melihat, mengunduh, dan membuat salinan repositori. Jangan menambahkan kredensial ke file mana pun.

Jika nanti ingin menambahkan lisensi, tambahkan file `LICENSE` secara terpisah dan pilih lisensi yang sesuai. Saat ini repositori belum memiliki lisensi eksplisit.
