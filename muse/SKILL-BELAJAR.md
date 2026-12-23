---
name: mechanism-object-muse-belajar
description: Lapisan belajar untuk skill mechanism-object-reel di Muse. Mengubah setiap hasil yang meleset menjadi aturan tetap, sehingga jumlah koreksi menyusut dari topik ke topik. Mengatur kartu topik, uji satu shot, delapan kriteria lulus, tabel diagnosis gejala-ke-koreksi, dan catatan pelajaran yang hanya boleh berisi hal yang sudah diuji.
---

# Belajar dari Setiap Hasil — Muse

## Mengapa skill ini ada

Katalog 100 ide memberi topik, bentuk visual, dan fokus. Itu belum resep: tidak ada jumlah komponen, tidak ada angka, tidak ada kriteria lulus. Muse bisa membuat video dari topik itu, tetapi hasil pertama biasanya meleset pada hal yang sama berulang kali — jumlah bagian berubah antar-shot, kamera berputar sendiri, casing yang dibuka tidak kembali ke posisi semula, dan tulisan liar muncul di render.

Skill ini tidak menambah topik. Ia mengatur **cara Muse belajar** supaya koreksi yang berhasil sekali tidak hilang, dan supaya koreksi yang sama tidak perlu diulang di topik berikutnya.

## Kontrak kerja

1. **Selesai** berarti klip jadi, delapan kriteria diperiksa satu per satu, dan pelajaran dicatat. Bukan "sudah dibuat".
2. **Maksimal tiga putaran koreksi per shot.** Sesudah tiga, ubah parameternya — sederhanakan mekanisme, ganti sudut, kurangi komponen — jangan mengulang kalimat koreksi yang sama.
3. **Jangan mencatat yang belum diuji.** Setiap catatan berstatus `dugaan` atau `terbukti`. Hanya `terbukti` yang boleh naik menjadi aturan tetap.
4. **Jangan mengarang komponen** demi hasil yang lebih menarik. Kalau susunan sebenarnya tidak diketahui, sederhanakan dan sebutkan penyederhanaannya.
5. **Satu topik, satu sesi belajar.** Jangan menguji tiga mekanisme sekaligus; variabelnya jadi tidak jelas.

## Alur 0–7

### 0. Baca dulu, jangan menebak

Sebelum menulis prompt apa pun, baca:

- [`MUSE-PROMPT.txt`](MUSE-PROMPT.txt) — aturan produksi yang sudah ada,
- [`PELAJARAN.md`](PELAJARAN.md) — kegagalan yang sudah tercatat,
- [`../references/KATALOG-REFERENSI.md`](../references/KATALOG-REFERENSI.md) — pilih satu ide, satu bentuk visual, satu gaya,
- kartu topik di `kartu/`, bila sudah ada.

Keluaran tahap ini: tiga baris — ide nomor berapa, bentuk visual apa, gaya apa. Tanpa itu, jangan lanjut.

### 1. Buat kartu topik sebelum generate

Kartu topik adalah yang membedakan "ide" dari "resep". Satu kartu per mekanisme, disimpan di `kartu/<nama-mekanisme>.md`, memakai templat di bawah. Kartu yang belum ada berarti topik itu belum siap; isi dulu, baru generate.

### 2. Kunci visual

Tulis dua blok dan salin ke setiap prompt:

- **OBJECT LOCK:** bentuk, warna, material, jumlah bagian penting, proporsi, sumbu gerak.
- **STYLE LOCK:** set, palette, pencahayaan, kamera, tingkat detail.

Buat satu master image objek tanpa teks. Semua shot memakai gambar itu sebagai referensi. Kalau platform tidak mendukung referensi, pakai frame terbaik dari shot pertama.

### 3. Uji satu shot dulu

Jangan menghasilkan enam shot sebelum satu shot lolos. Pilih shot yang paling menentukan — biasanya **cutaway reveal** atau **transfer** — karena di situlah kesalahan mekanisme paling terlihat. Kalau shot tersulit sudah benar, sisanya jauh lebih mudah.

### 4. Periksa dengan delapan kriteria

Nilai tiap shot satu per satu. Jangan memberi nilai global "sudah bagus".

| # | Kriteria | Cara memeriksa |
|---:|---|---|
| 1 | Jumlah bagian penting sama dengan OBJECT LOCK | hitung gigi/bilah/pin/piston di frame |
| 2 | Hanya komponen yang terhubung yang bergerak | sebut mana yang bergerak, mana yang statis |
| 3 | Arah putaran/translasi sesuai rantai sebab-akibat | tulis arahnya: searah jarum jam, naik, maju |
| 4 | Tidak ada bagian menembus bagian lain | periksa kontak gigi dan klep |
| 5 | Orientasi kamera tetap; objek tidak berpindah | bandingkan dengan shot sebelumnya |
| 6 | Tidak ada tulisan, logo, atau angka liar | periksa seluruh frame, termasuk tepi |
| 7 | Set, material, dan cahaya konsisten | warna meja, mat, dan latar sama |
| 8 | Pose akhir dapat disambung ke pose awal (bila loop) | bandingkan frame pertama dan terakhir |

Kriteria 1, 3, dan 6 adalah yang paling sering gagal. Periksa itu lebih dulu.

### 5. Koreksi satu variabel per kalimat

Satu kalimat koreksi mengubah satu hal. "Buat lebih bagus" tidak menghasilkan apa pun. Gunakan tabel diagnosis di bawah, lalu tulis ulang hanya bagian yang salah.

### 6. Catat pelajaran

Tambahkan ke [`PELAJARAN.md`](PELAJARAN.md) dengan format: **gejala → sebab → perbaikan → cara cek → status**. Satu sampai tiga entri per sesi, bukan dua puluh. Catatan yang menumpuk tidak terbaca.

### 7. Naikkan yang terbukti menjadi aturan tetap

Kalau satu koreksi berhasil dua kali pada topik berbeda, pindahkan ke [`MUSE-PROMPT.txt`](MUSE-PROMPT.txt) sebagai aturan, dan sebutkan di laporan bahwa prompt berubah. Ini satu-satunya cara ralat menyusut antar-topik. Koreksi yang hanya berhasil sekali tetap di `PELAJARAN.md`, jangan dijadikan aturan.

## Tabel diagnosis

Pakai kalimat di kolom kanan apa adanya; ganti bagian dalam kurung.

| Gejala | Sebab paling sering | Kalimat koreksi |
|---|---|---|
| Jumlah gigi/pin/bilah berubah antar-shot | referensi berganti tiap shot | `Gunakan gambar referensi yang sama untuk shot ini. Jumlah (gigi) harus sama persis dengan referensi: (N). Jangan mengubah bentuk atau jumlah bagian.` |
| Kamera berputar atau bergerak sendiri | prompt tidak mengunci kamera | `Kunci kamera pada posisi (three-quarter) yang sama seperti shot sebelumnya. Tidak ada gerak kamera, orbit, zoom, atau perubahan sudut.` |
| Casing yang dibuka tidak kembali ke posisi semula | pose akhir tidak ditentukan | `Kembalikan objek ke pose awal shot pertama: (sisi casing) tertutup, posisi komponen sama, sudut kamera sama.` |
| Semua komponen bergerak bersamaan | lebih dari satu aksi diminta | `Hanya (komponen A) yang bergerak. Komponen lain, termasuk (komponen B), diam sepenuhnya. Satu gerakan saja.` |
| Muncul bagian yang tidak ada di model | prompt terlalu umum | `Hapus semua komponen yang tidak ada di referensi. Objek hanya terdiri dari: (daftar 3–5 bagian).` |
| Teks, angka, atau logo liar di render | generator diminta menulis | `Tanpa teks, tanpa angka, tanpa logo, tanpa watermark, tanpa label. Semua tulisan ditambahkan di editor.` |
| Roda/poros berputar tanpa sumber gerak | rantai sebab-akibat tidak ditulis | `Tunjukkan sumber gerak lebih dulu: (handle/tuas/aliran) menggerakkan (bagian A), lalu (bagian B) merespons. Jangan memutar bagian lain.` |
| Bentuk meleleh atau berubah di tengah klip | durasi klip terlalu panjang | `Perpendek klip menjadi (4) detik dan kurangi jumlah bagian yang bergerak. Pertahankan geometri kaku; jangan meleleh atau berubah bentuk.` |
| Skala berubah antar-shot | tidak ada acuan ukuran | `Pertahankan skala yang sama seperti shot sebelumnya. Acuan: (benda/meja) memiliki ukuran yang sama di setiap shot.` |
| Latar dan warna bergeser | STYLE LOCK tidak disalin | `Gunakan set yang sama: (meja kayu terang, mat teal, pegboard pastel). Warna dan pencahayaan identik dengan shot referensi.` |
| Gerak terlihat benar tapi mekanismenya salah | visual menyenangkan mengalahkan fungsi | `Ulangi shot ini dengan mekanisme yang benar: (rantai sebab-akibat). Abaikan hasil sebelumnya.` |

## Kartu topik

Simpan di `kartu/<nama>.md`. Delapan baris, tidak lebih; kartu yang panjang tidak dipakai.

```text
Objek: 
Pertanyaan mekanis: 
Komponen utama (3–5, dengan jumlah): 
Sumbu/arah gerak tiap komponen: 
Urutan shot (5–6): 
Jebakan khas topik ini: 
Yang disederhanakan: 
Kriteria lulus (angka/hal yang bisa diperiksa): 
```

### Contoh terisi

Tiga kartu siap pakai ada di [`kartu/`](kartu/README.md): [`ratchet-wrench.md`](kartu/ratchet-wrench.md), [`gembok-pin-tumbler.md`](kartu/gembok-pin-tumbler.md), dan [`gear-pump.md`](kartu/gear-pump.md). Buka salah satu untuk melihat tingkat rinci yang dimaksud — delapan baris, dengan angka dan satu penyederhanaan yang disebut terang-terangan.

Kartu contoh itu titik awal, bukan kebenaran teknis. Kalau model yang dipakai berbeda — jumlah gigi, jumlah pin — ubah angkanya dan sebutkan sumbernya, jangan biarkan Muse memilih sendiri.

## Anggaran ralat

| Batas | Angka | Alasan |
|---|---:|---|
| Putaran koreksi per shot | 3 | lewat dari itu, masalahnya biasanya parameter, bukan kalimat |
| Shot kunci yang diuji lebih dulu | 2 | cutaway dan transfer |
| Topik per sesi | 1 | supaya sebab-akibat koreksi jelas |
| Pelajaran baru per sesi | 1–3 | lebih dari itu tidak terbaca |

## Anti-pola

- Menghasilkan enam shot sekaligus, lalu menilai "keseluruhan". Kesalahan tidak terlacak ke shot mana.
- Menyebut "lebih realistis", "lebih bagus", "lebih detail" tanpa angka atau bagian yang disebut.
- Mengulang kalimat koreksi yang sama tiga kali dengan harapan berbeda hasil. Ubah parameter.
- Menyalin hasil yang mekanismenya salah karena geraknya terlihat bagus. Itu kegagalan, bukan keberhasilan.
- Menulis pelajaran dari ingatan tanpa menguji. Tandai `dugaan`.
- Menambah aturan baru ke prompt utama setelah satu keberhasilan. Tunggu dua.
- Meminta Muse menulis judul atau subtitle di dalam render. Teks selalu dari editor.
- Mengklaim visual generatif sebagai bukti alat sudah diuji.

## Laporan akhir sesi

Tulis 3–5 baris:

1. Topik dan kartu yang dipakai (atau dibuat).
2. Shot yang lolos delapan kriteria; shot yang tidak.
3. Koreksi yang berhasil dan berapa putaran dipakai.
4. Pelajaran yang dicatat, dengan status `dugaan` atau `terbukti`.
5. Yang belum diperiksa — selalu ada, sebutkan.
