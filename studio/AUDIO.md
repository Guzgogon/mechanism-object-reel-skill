# Jalur audio: VO dan musik

Video mekanisme tanpa suara hanya separuh. Halaman studio sekarang bisa menerima satu berkas audio — narasi VO, musik, atau keduanya yang sudah digabung — lalu **mencampurnya ke dalam rekaman**. Tidak ada unggahan ke server: berkas dibaca dari perangkat, diputar lewat Web Audio, dan digabung dengan gambar di peramban.

## Cara pakai

1. Rekam VO Anda lebih dulu ( aplikasi perekam apa pun, 48 kHz, mono sudah cukup).
2. Buka studio, pada baris **VO / musik** pilih berkasnya. Durasi dan peringatan "lebih pendek dari 48 dtk" muncul di sebelahnya.
3. Tekan **Rekam**. Audio mulai dari detik 0 bersama animasi, dan berhenti saat rekaman selesai.
4. Hasilnya satu berkas video dengan audio di dalamnya. Kalau VO lebih pendek daripada video, sisa video hening — tidak ada perulangan otomatis.

Jeda dan Ulangi ikut menjeda/mengulang audio, bukan hanya gambar.

## Skrip VO untuk episode pompa gigi

±125 kata, cocok untuk 48 detik. Tanda waktu mengikuti babak di `pola/pompa-gigi.md`.

| Waktu | Kalimat |
|---:|---|
| 0–4 dtk | Pompa ini tidak punya katup. Tidak ada yang membuka dan menutup. Hanya dua roda gigi yang saling mengunci. |
| 4–9 dtk | Cairan harus masuk, lalu tidak boleh kembali. Di pompa lain, itu tugas katup. |
| 9–17 dtk | Di sini, dua gigi yang mengunci di tengah jadi sekat. Gigi yang membuka celah menyedot; gigi yang menutup celah menekan. |
| 17–22 dtk | Sekarang kita buat salah dulu. Kedua gigi diputar searah. |
| 22–27 dtk | Lihat: cairan hanya berputar di tempat. Tidak ada ruang yang mengecil, jadi tidak ada tekanan. |
| 27–31 dtk | Arah gigi kanan dibalik. Sekarang keduanya berlawanan. |
| 31–37 dtk | Celah di antara gigi mengecil, cairan terdorong keluar lewat port atas. |
| 37–41 dtk | Putaran naik, alirannya tetap. Itulah seluruh rahasianya: bukan katup, melainkan dua gigi yang saling mengunci. |
| 41–44 dtk | Tapi ada batasnya. Cairan berserat atau berlumpur bisa membuat gigi macet. |
| 44–48 dtk | Episode berikutnya: pompa sentrifugal — yang justru tidak punya gigi sama sekali. |

## Subtitle

Tombol **Subtitle .srt** mengunduh berkas SRT yang dibangun dari tabel `STEPS` dan `STAGES` di `main.js` — jadi subtitle selalu sama dengan yang tampil di layar. Cocok untuk diunggah ke editor video, atau dipakai apa adanya di platform yang menerima SRT.

Kalau VO Anda berbeda kata dari subtitle, ubah `sub` pada `STEPS`/`STAGES`; jangan mengedit SRT hasil unduhan karena akan tertimpa saat diunduh lagi.

## Yang perlu diketahui

- **Basis audio dihitung ulang.** Audio diputar dengan `currentTime` dari nol saat Rekam ditekan, jadi VO harus direkam pas 48 detik. Kalau VO Anda 52 detik, potong dulu.
- **Ekstensi bergantung peramban.** Safari biasanya menghasilkan `video/mp4`; Chrome/Firefox `video/webm`. Keduanya diterima platform besar, tetapi kalau butuh MP4 pasti, rekam di Safari atau konversi setelahnya.
- **Bitrate** 12 Mbps pada 1080×1920, 6 Mbps pada 720×1280.
- **Merekam dengan audio lebih berat** daripada tanpa. Kalau ponsel terasa panas atau rekaman tersendat, turunkan ke 720×1280 lebih dulu sebelum menuduh kodenya.
- **Belum diuji** dengan berkas audio sungguhan di perangkat: pencampuran memakai `createMediaElementSource` + `createMediaStreamDestination`, API yang didukung Safari dan Chrome, tetapi jalur ini belum diverifikasi ujung ke ujung di iPhone.
