# Episode — Pompa Gigi

Episode contoh yang sama dengan yang dirender di [`../studio/`](../studio/README.md). Waktunya cocok dengan konstanta di `studio/main.js`, jadi bisa dipakai sebagai pembanding saat mengubah kode.

## 1. Kartu episode

```text
Objek: pompa gigi kecil, casing aluminium, dua roda gigi 12 gigi
Durasi: 48 dtk

JANJI (0–4 dtk):
  "Pompa ini tidak punya katup. Hanya dua roda gigi."

MASALAH 1:
  Cairan harus masuk, lalu tidak boleh berbalik lewat jalur yang sama.

KOMPONEN X: dua roda gigi yang mengunci di tengah
  Titik sentuh kedua gigi bekerja sebagai sekat, bukan sebagai katup.

MASALAH 2:
  Dua gigi yang berputar searah tidak memerangkap cairan di antara giginya.

KOMPONEN Y: arah putaran berlawanan
  Gigi yang berlawanan arah membentuk ruang tertutup yang mengecil, sehingga cairan terdorong keluar.

KEGAGALAN (18–30 dtk):
  Versi salah: kedua gigi berputar searah.
  Akibat terlihat: cairan berputar di tempat, tidak naik, tidak keluar.

PERBAIKAN (30–40 dtk):
  Yang berubah hanya: arah putaran gigi B.
  Hasil: cairan naik di dua sisi dan keluar dari port atas.

CATCH (40–48 dtk):
  Cairan dengan partikel padat bisa membuat gigi macet — pompa ini bukan untuk lumpur atau cairan berserat.

TEASER:
  Episode berikutnya: pompa sentrifugal, yang tidak butuh dua gigi.
```

## 2. Rantai masalah

```text
Tanpa katup, cairan bisa berbalik
  → dua gigi yang mengunci di tengah jadi sekat
  → tapi gigi searah tidak memerangkap cairan
  → arah putaran harus berlawanan
  → aliran keluar stabil
  → tapi cairan dengan partikel padat bisa membuat gigi macet
```

Uji hapus: kalau "arah putaran berlawanan" dihapus, janji di detik pertama tidak bisa dibayar. Berarti komponen itu memang perlu.

## 3. Pemetaan waktu

| Waktu | Babak | Visual |
|---:|---|---|
| 0–4 | Hook | Kedua gigi berputar, cairan mengalir; judul "TANPA KATUP" |
| 4–18 | Build | Dudukan, casing belakang, gigi A, gigi B, poros, casing depan, port masuk, port keluar — tiap komponen dengan fungsinya |
| 18–30 | Masalah | Gigi B dibalik searah; cairan berputar di tempat; chip "SALAH" |
| 30–40 | Bukti | Arah dikembalikan; cairan naik dan keluar; chip "BENAR" |
| 40–48 | Catch | Kartu keterbatasan + teaser |

## 4. Kalimat yang dipakai

```text
0–4    Pompa ini tidak punya katup. Hanya dua roda gigi.
5      Cairan harus masuk, lalu tidak boleh berbalik.
7      Dua gigi yang mengunci di tengah bekerja sebagai sekat.
11     Casing menutup rapat supaya cairan tidak bocor ke samping.
18     Tapi kalau kedua gigi berputar searah, cairan tidak terperangkap.
24     Tidak ada yang naik. Tidak ada yang keluar.
31     Balik arah gigi B, dan ruang di antara gigi mengecil.
35     Cairan terdorong naik di dua sisi, lalu keluar di atas.
41     Pompa ini tidak cocok untuk cairan berserat atau berlumpur.
45     Gigi bisa macet. Episode berikutnya: pompa sentrifugal.
```

Jumlah: 92 kata. Pendek, karena sebagian penjelasan dibawa visual. Untuk versi bernarasi penuh, tambahkan 20–30 kata di babak build.

## 5. Yang disederhanakan

- Celah antara gigi dan casing tidak dimodelkan sebagai kebocoran nyata.
- Aliran digambarkan dengan partikel warna, bukan simulasi fluida.
- Tekanan dan laju aliran tidak disebut angkanya.
- Jumlah gigi 12 dipilih karena terbaca di layar potret, bukan karena pompa asli memakainya.
