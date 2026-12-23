# Pelajaran Muse — jangan diulang

Catatan untuk skill [`SKILL-BELAJAR.md`](SKILL-BELAJAR.md). Dibaca **sebelum** membuat shot pertama, ditambah **sesudah** sesi selesai.

Format tiap entri: **gejala → sebab → perbaikan → cara cek → status**.

Status hanya dua: `dugaan` (belum diuji, dari pola umum) atau `terbukti` (pernah diuji dan berhasil). Hanya yang `terbukti` boleh naik menjadi aturan tetap di [`MUSE-PROMPT.txt`](MUSE-PROMPT.txt). Jangan menghapus entri lama; turunkan statusnya kalau ternyata salah.

---

## Dugaan awal (belum diuji)

Semua entri di bawah ini berasal dari pola umum video generatif, bukan dari pengujian akun Muse tertentu. Turunkan atau naikkan statusnya setelah diuji.

1. **Jumlah gigi atau pin berubah antar-shot.**
   Sebab: setiap shot memakai referensi berbeda atau prompt tanpa jumlah.
   Perbaikan: sebut angka di OBJECT LOCK dan ulangi di setiap prompt: `jumlah (gigi) sama persis: (N)`.
   Cek: hitung pada frame tiap shot. Status: `dugaan`.

2. **Kamera berputar walau diminta statis.**
   Sebab: kata "cinematic" atau "dynamic" memancing orbit; shot kedua tidak menyebut kamera.
   Perbaikan: kunci eksplisit `fixed (three-quarter) camera, no camera movement, no orbit, no zoom`.
   Cek: bandingkan sudut frame pertama dan terakhir. Status: `dugaan`.

3. **Cutaway tidak kembali ke bentuk utuh.**
   Sebab: pose akhir tidak pernah ditentukan.
   Perbaikan: shot penutup menyebut pose awal secara harfiah: `sama seperti shot pertama: (sisi casing) tertutup`.
   Cek: bandingkan frame pertama shot 1 dan shot terakhir. Status: `dugaan`.

4. **Semua bagian bergerak sekaligus.**
   Sebab: prompt meminta "mekanisme bekerja" alih-alih satu aksi.
   Perbaikan: satu aksi per shot, dan sebutkan bagian yang **diam**: `hanya (pawl) bergerak; bagian lain statis`.
   Cek: daftar bagian yang bergerak, hitung. Status: `dugaan`.

5. **Teks atau angka liar muncul di render.**
   Sebab: model diminta menulis, atau set memancing label pabrikan.
   Perbaikan: larangan eksplisit `no text, no numbers, no logo, no watermark, no labels`; semua teks dari editor.
   Cek: periksa seluruh frame, termasuk tepi dan latar. Status: `dugaan`.

6. **Aliran atau gaya divisualkan dua arah.**
   Sebab: arah aliran tidak dinyatakan, hanya "menunjukkan aliran".
   Perbaikan: sebut titik masuk dan keluar: `aliran hanya dari (sisi masuk) ke (sisi keluar)`.
   Cek: ikuti panah/warna dari frame ke frame. Status: `dugaan`.

7. **Bentuk meleleh pada klip panjang.**
   Sebab: 8–10 detik dengan banyak bagian bergerak.
   Perbaikan: potong ke 4–6 detik, kurangi bagian bergerak, tambah `keep rigid geometry, no melting`.
   Cek: periksa frame tengah, bukan hanya awal dan akhir. Status: `dugaan`.

8. **Latar dan warna bergeser antar-shot.**
   Sebab: STYLE LOCK hanya ada di prompt pertama.
   Perbaikan: salin STYLE LOCK utuh ke setiap prompt, bukan diringkas.
   Cek: bandingkan warna meja, mat, dan latar. Status: `dugaan`.

9. **Gerak terlihat bagus tetapi mekanismenya salah.**
   Sebab: penilaian visual mendahului penilaian fungsi.
   Perbaikan: periksa kriteria 1–3 lebih dulu, baru estetika; buang shot yang gagal walau menarik.
   Cek: tulis rantai sebab-akibat dan cocokkan dengan gerak. Status: `dugaan`.

10. **Hasil membaik lalu memburuk pada shot berikutnya.**
    Sebab: koreksi yang berhasil tidak dipindahkan ke prompt utama, jadi hilang saat konteks berganti.
    Perbaikan: naikkan ke aturan tetap setelah berhasil dua kali.
    Cek: bandingkan jumlah koreksi pada sesi berikutnya. Status: `dugaan`.

---

## Terbukti

Belum ada. Isi bagian ini hanya setelah satu sesi uji nyata di Muse, dengan format di atas dan tanggal.

```text
## YYYY-MM-DD — <topik>
1. **<gejala>.** Sebab: … Perbaikan: … Cek: … Status: terbukti.
```
