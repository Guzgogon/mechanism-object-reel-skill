# Cara Memakai Skill Micro Build Reel

## Isi paket

- `SKILL.md`: instruksi lengkap yang dibaca oleh agen AI.
- `BEDAH-REFERENSI.md`: hasil bedah tujuh Reel referensi dan batas pengamatannya.

Skill ini bersifat tool-agnostic. Ia dapat dipakai pada agen yang mendukung format `SKILL.md`, atau disalin sebagai instruksi/proyek pada alat AI lain.

## Cara tercepat

Salin seluruh isi `SKILL.md` ke agen AI, lalu berikan perintah berikut:

```text
Gunakan skill micro-build-reel.
Topik: [PROYEK].
Bahasa: Indonesia.
Mode: AI-CGI sebagai visualisasi konsep.
Durasi: 52 detik.
Merek: [NAMA MEREK SAYA].
Harga: Rupiah; tandai estimasi jika belum ada sumber.
Buat paket produksi lengkap: fakta, naskah VO, shot list, prompt per-shot, aset, audio, rencana edit, caption, dan QC.
Jangan mengklaim alat sudah dibuat atau diuji.
```

Jika agen mendukung skill berbasis folder, letakkan folder ini sebagai satu skill dan panggil nama `micro-build-reel`.

## Contoh untuk video bahasa Inggris

```text
Use the micro-build-reel skill.
Topic: a palm-sized line-following robot.
Language: English.
Visual mode: AI-CGI concept visualization.
Duration: 52 seconds.
Brand: [MY BRAND].
Use price estimates only when clearly labelled.
Create the full production pack and keep the mechanism beginner-friendly.
```

## Contoh dengan footage nyata

```text
Gunakan skill micro-build-reel untuk [PROYEK].
Mode: hybrid.
Saya memiliki footage komponen dan hasil uji nyata.
Buat naskah serta shot list, lalu tandai shot mana yang harus memakai footage asli dan mana yang boleh berupa animasi penjelasan.
Jangan mengganti hasil uji nyata dengan visual AI.
```

## Urutan produksi yang disarankan

1. Periksa bagian **Fakta dan keamanan**; lengkapi harga, datasheet, dan hasil uji.
2. Revisi naskah sampai hook dan demo benar-benar menjawab satu janji yang sama.
3. Rekam/generate VO untuk mendapatkan timing nyata.
4. Buat master set dan model sheet objek sebelum membuat shot.
5. Generate/render keyframe tanpa teks.
6. Animasikan keyframe per-shot; pertahankan bentuk dan jumlah komponen.
7. Edit berdasarkan VO, lalu tambahkan judul, subtitle, angka, dan infografis di editor video.
8. Dengarkan audio dan tonton hasil pada ukuran layar ponsel.
9. Selesaikan checklist QC tanpa mencentang hal yang belum benar-benar diperiksa.
10. Ekspor 9:16 dan publikasikan dengan label simulasi/konsep bila tidak ada build nyata.

## Pengaturan yang paling memengaruhi hasil

- **Topik:** pilih masalah yang dapat terlihat, bukan sekadar daftar fitur.
- **Mode:** `AI-CGI` untuk gaya diorama referensi; `live-action` untuk tutorial nyata; `hybrid` untuk footage asli + infografis.
- **Mekanisme inti:** satu hambatan teknis yang menjadi turning point.
- **Demo:** before-after dari sudut sama biasanya lebih kuat daripada montase komponen.
- **Catch:** satu keterbatasan nyata membuat video lebih kredibel.
- **Bahasa dan tempo:** timing akhir harus mengikuti rekaman VO, bukan jumlah kata semata.

## Catatan penting

Paket ini tidak otomatis menghasilkan file video. Ia menyiapkan keputusan kreatif, prompt, dan struktur produksi. Pembuatan video tetap memerlukan alat generasi visual/3D atau footage, alat VO, dan editor video.

Gaya referensi dipakai untuk mempelajari struktur cerita dan bahasa visual. Gunakan merek, naskah, model, dan aset sendiri.
