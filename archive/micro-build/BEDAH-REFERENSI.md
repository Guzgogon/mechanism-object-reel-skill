# Bedah Reels @microlabsmv

## Ruang lingkup dan batas pengamatan

Tujuh Reel publik berhasil diidentifikasi dan diamati melalui halaman Reel masing-masing. Pengamatan mencakup metadata video, transkrip narasi, serta frame yang diambil pada beberapa titik waktu.

Batas penting:

- Audio tidak didengar langsung. Keberadaan narasi diketahui dari transkrip dan track audio, tetapi karakter suara, musik latar, dan SFX tidak dapat diverifikasi.
- Alat produksi tidak disebutkan oleh akun. Kesimpulan bahwa visual tampak seperti CGI/3D atau dibantu AI adalah inferensi visual, bukan fakta yang dikonfirmasi.
- Batas antarscene dalam bedah ini merupakan estimasi dari urutan narasi dan durasi, bukan timestamp kata per kata.
- Harga dan klaim teknis dalam video adalah isi referensi, bukan otomatis fakta yang sudah diverifikasi untuk ditiru.

## 1. Positioning akun

Akun ini memakai satu format yang sangat fokus: **gadget DIY berukuran kecil, murah, dan dijelaskan lewat satu mekanisme yang menarik**. Contohnya meliputi mini drone, RC V-22 Osprey, RC drift, kamera termal, pendeteksi gas, dan alarm kulkas.

Dayak tariknya bukan hanya “cara merakit”, melainkan gabungan:

1. Benda yang langsung dikenali.
2. Ukuran atau harga yang mengejutkan.
3. Masalah teknis yang divisualkan.
4. Solusi kecil yang terasa cerdas.
5. Demo yang membayar rasa penasaran.
6. Kelemahan jujur yang membuat klaim terasa lebih masuk akal.

Bio yang sangat singkat dan judul deskriptif memperkuat kesan akun belajar, bukan vlog personal. Tidak ada talking head yang menjadi pusat konten.

## 2. Reel yang diamati

| Reel | Durasi | Hook/perangkat cerita utama |
|---|---:|---|
| Mini drone dengan 6 bagian | ±56 dtk | Benda muat di telapak + hanya enam bagian |
| Mini RC V-22 Osprey | ±57 dtk | Helikopter lambat, pesawat butuh runway, lalu mekanisme gabungan |
| Kamera live 2 g pada mini drone | ±51 dtk | Lanjutan episode: drone bisa hover tetapi “buta” dan belum dapat dikendalikan |
| Drift RC dan remote $24 | ±56 dtk | Produk $200 versus build $24 |
| Kamera termal $45 | ±54 dtk | Produk $319 versus build $45 |
| Gas leak guard $11 | ±48 dtk | Gas tak terlihat turun ke lantai saat malam |
| Fridge saver $10 | ±47 dtk | Pintu kulkas terbuka 2 cm dan makanan berisiko rusak |

Pola durasinya konsisten: seluruh contoh berada di sekitar **47–57 detik**.

## 3. Anatomi cerita yang berulang

### A. Hook: 0–5 detik

Tiga hook yang paling sering muncul:

- **Kontras harga:** “A real thermal camera costs $319. I built one for $45.”
- **Masalah tak terlihat:** gas turun ke lantai atau pintu kulkas tidak tertutup penuh.
- **Kekurangan episode sebelumnya:** drone sudah hover tetapi belum punya kamera dan kendali.

Hook selalu membawa objek atau masalah di frame. Penonton tidak perlu menunggu intro logo untuk memahami topik.

### B. Build: sekitar 5–25 detik

Komponen diperkenalkan dalam urutan yang mudah diikuti. Nama komponen tidak berdiri sendiri; hampir selalu disertai salah satu dari berikut:

- fungsi,
- ukuran,
- harga,
- alasan komponen itu dibutuhkan.

Contoh pola: ESP32 sebagai otak, sensor sebagai pengukur, driver/MOSFET sebagai pengendali daya, lalu baterai dan casing.

Rahasianya adalah **satu komponen = satu gagasan visual**. Daftar belanja berubah menjadi rangkaian sebab-akibat.

### C. Masalah dan mekanisme: sekitar 25–40 detik

Setiap episode menyimpan satu pertanyaan teknis:

- Mengapa pin chip tidak dapat menggerakkan motor secara langsung?
- Mengapa drone dengan dua rotor kehilangan keseimbangan depan-belakang?
- Mengapa kamera mati saat throttle penuh?
- Mengapa kaca bening membuat objek panas menghilang pada kamera termal?
- Mengapa otak alarm kulkas dipasang di luar?

Pertanyaan ini memberi alasan untuk terus menonton. Solusinya kemudian diperlihatkan melalui animasi mekanisme atau infografis sederhana.

### D. Demo dan catch: sekitar 40–50 detik

Demo tidak selalu hanya menampilkan keberhasilan. Format terkuat adalah:

1. Tanpa fitur: mobil spin out, drone tidak stabil, atau gambar panas hilang.
2. Dengan fitur: gyro mengoreksi, kipas tambahan menstabilkan, atau hot spot muncul.
3. Catch: hanya cocok di lantai halus, baterai singkat, latensi Wi-Fi, false positive, atau kabel mudah terjepit.

Keterbatasan ini penting secara cerita dan etika. Ia mencegah video terasa seperti iklan yang terlalu sempurna.

### E. Payoff dan CTA: sekitar 50–57 detik

Penutup mengulang harga/manfaat dalam frasa pendek, lalu mengajak penonton mengikuti build berikutnya. Beberapa video menambahkan teaser seperti pilihan proyek selanjutnya atau kelanjutan “part 3”.

Artinya, CTA bukan hanya promosi akun; ia membuat episode terasa sebagai serial.

## 4. Bedah contoh paling kuat

### Mini drone: penjelasan lewat rantai sebab-akibat

Urutan naratifnya kurang lebih:

1. Ukuran telapak + enam bagian.
2. ESP32-C3 sebagai otak.
3. Frame dan empat motor.
4. Masalah: arus pin terlalu kecil.
5. Solusi: MOSFET sebagai sakelar elektronik.
6. Masalah berikutnya: arah putaran dan torsi.
7. Sensor gerak menjalankan koreksi berulang.
8. Baterai, kode stabilisasi, lalu hover.

Yang membuatnya menarik adalah bukan jumlah komponen, melainkan fakta bahwa setiap komponen menyelesaikan masalah yang baru saja diperlihatkan. Infografis arus mengubah konsep abstrak menjadi perbandingan visual.

### V-22 Osprey: kegagalan sebagai turning point

Urutan ceritanya:

1. Kelemahan helikopter dan pesawat.
2. V-22 sebagai mekanisme transformasi.
3. Versi micro RC.
4. Uji awal gagal dan pesawat menukik.
5. Kipas ketiga sebagai trik.
6. Uji akhir: naik, tilt rotor, terbang, lalu mendarat.
7. Catch: durasi baterai singkat.

Kegagalan di tengah video mencegah bagian perakitan menjadi datar. Satu tambahan mekanisme menjadi payoff, bukan sekadar detail teknis.

### Kamera termal: demonstrasi counterintuitive

Urutan ceritanya:

1. Harga komersial versus DIY.
2. Kamera biasa tidak melihat panas.
3. Komponen utama dan sensor array.
4. Twist: gelas kaca bening justru menghalangi/merefleksikan radiasi yang relevan.
5. Mug panas “menghilang” di balik kaca.
6. Kaca digeser, hot spot terlihat.
7. Catch: hasil lebih blok daripada alat komersial.

Ini contoh terbaik untuk prinsip **demo harus menjawab hook**. Penonton datang karena harga, tetapi bertahan karena eksperimen kaca yang tidak intuitif.

## 5. Bahasa visual

### Set dan palet

Yang terlihat berulang:

- pegboard putih atau abu muda,
- meja kayu terang,
- cutting mat teal/sian dengan grid,
- objek berwarna putih/abu dengan detail komponen yang jelas,
- aksen kuning untuk angka/harga.

Set malam biru gelap dipakai ketika masalahnya tak terlihat, seperti gas. Ini bukan sekadar variasi: kontras gelap membantu plume gas, LED, dan alarm menjadi lebih terbaca.

### Kamera dan gerak

- Kamera cenderung statis.
- Hero shot menggunakan sudut tiga-perempat atau diorama luas.
- Perakitan memakai top-down/close-up.
- Detail chip dan konektor memakai makro.
- Objek atau komponen yang bergerak masuk dan mengunci; kamera tidak terus-menerus mengorbit.
- Gerak mekanisme sangat halus dan terlihat disutradarai.

Kesan keseluruhan adalah studio miniatur 3D. Namun, apakah dibuat dengan Blender, alat CGI lain, AI video, atau kombinasi tidak dapat dipastikan dari halaman.

### Typography

Hierarki yang terlihat:

1. Pil logo putih kecil di atas-tengah.
2. Eyebrow kecil ALL-CAPS.
3. Judul besar ALL-CAPS teal.
4. Subtitle putih sangat tebal dengan outline gelap di bawah.
5. Highlight kotak teal untuk istilah teknis dan kuning untuk angka/harga.
6. Kartu putih rounded untuk infografis.

Fungsi desain ini lebih penting daripada bentuk persisnya: penonton dapat mengenali judul, angka, dan istilah kunci bahkan sambil menonton cepat.

## 6. Naskah dan ritme

Pola yang teramati:

- Sekitar 120–155 kata pada sebagian besar contoh.
- Sekitar 11–14 kalimat.
- Kalimat aktif dan present tense.
- Banyak kata kerja imperatif saat perakitan.
- Angka konkret muncul pada hook, komponen, demo, dan penutup.
- Narasi berlangsung hampir sepanjang video.
- Struktur informasi padat, tetapi setiap kalimat hanya membawa satu gagasan.

Rekomendasi produksi yang lebih aman daripada meniru ritme secara buta: tulis 120–150 kata, lakukan uji baca, lalu sesuaikan shot dengan rekaman VO nyata.

## 7. Proses produksi yang paling masuk akal

Ini adalah **rekonstruksi workflow**, bukan pengakuan proses dari pemilik akun:

1. Pilih benda dengan hook harga, ukuran, atau masalah.
2. Riset satu mekanisme dan satu keterbatasan.
3. Tulis VO lengkap lebih dahulu.
4. Pecah setiap gagasan menjadi shot.
5. Bangun set visual dan model objek yang konsisten.
6. Buat keyframe/render tiap shot.
7. Animasikan hanya aksi yang dibutuhkan.
8. Rekam/generate VO dan jadikan sebagai timing utama.
9. Tambahkan judul, subtitle, infografis, dan angka di editor.
10. Edit before-after dari sudut yang sama.
11. Periksa kebenaran klaim, keterbacaan ponsel, dan durasi.
12. Ekspor vertikal dan publikasikan dengan judul deskriptif.

Untuk meniru efisiensi format ini tanpa menyalinnya, bagian yang paling penting adalah **konsistensi model sheet, radio cut berbasis VO, dan demo yang menjawab hook**.

## 8. Strategi serial dan publikasi

Judul cenderung deskriptif dan mudah dicari, misalnya “Build your own thermal camera”. Caption pendek; tagar tidak terlihat menjadi andalan utama.

Episode kamera drone menunjukkan strategi serial yang efektif:

- Episode 1 membangun kemampuan dasar.
- Episode 2 mengakui kekurangan kemampuan dasar.
- Episode 2 menambahkan fitur baru.
- Ending membuka kemungkinan upgrade berikutnya.

Format ini lebih kuat daripada ide acak harian karena penonton punya alasan mengikuti perkembangan proyek.

## 9. Yang layak ditiru dan yang tidak

### Tiru prinsipnya

- Satu proyek per episode.
- Hook visual dalam lima detik pertama.
- Satu konflik teknis.
- Komponen dijelaskan lewat fungsi.
- Failure-fix atau before-after.
- Satu keterbatasan jujur.
- Identitas set dan subtitle konsisten.
- Payoff yang menjawab opening.

### Jangan ditiru mentah-mentah

- Logo, nama, naskah, atau judul persis.
- Harga dan spesifikasi tanpa riset ulang.
- Visual AI yang diklaim sebagai bukti alat nyata berhasil.
- Detail rangkaian berisiko tanpa verifikasi.
- Kesan bahwa sensor DIY dapat menggantikan alat keselamatan bersertifikasi.

## 10. Formula ringkas

```text
Benda/masalah yang langsung terlihat
→ janji harga/ukuran/kemampuan
→ 3–5 kelompok komponen dengan fungsi
→ satu masalah teknis
→ satu trik/mekanisme
→ demo before-after
→ satu catch
→ payoff + episode berikutnya
```

Skill pada [SKILL.md](SKILL.md) mengubah formula ini menjadi paket produksi yang dapat dipakai untuk ide baru.
