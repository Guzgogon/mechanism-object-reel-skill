---
name: mechanism-object-reel
description: Membuat paket produksi animasi vertikal tentang mekanisme mesin atau benda. Berfokus pada cara kerja, urutan gerak, cutaway, exploded view, rakitan, interaksi komponen, serta visualisasi gaya, panas, fluida, atau listrik. Cocok untuk mesin, kendaraan, alat, produk, dan objek teknis; tanpa alur karakter dan tanpa kewajiban tema DIY atau harga.
---

# Mechanism & Object Reel

## Tujuan

Ubah satu mesin atau benda menjadi paket produksi animasi yang menjelaskan **bagaimana bentuk, bagian, dan geraknya menghasilkan fungsi tertentu**.

Pusat video bukan tokoh, harga, atau daftar fitur. Pusat video adalah:

> Bagian mana yang bergerak, mengapa bergerak, apa yang digerakkan, dan apa hasilnya.

Tetapi penjelasan yang benar saja tidak cukup. Video yang hanya menjelaskan ditinggalkan di detik kedelapan. Karena itu setiap episode dibangun dengan **pola lima babak**: janji, masalah, kegagalan, bukti, dan satu keterbatasan jujur. Mekanisme tetap harus benar — pola ini hanya mengatur urutan ketegangannya.

Skill ini menghasilkan naskah, storyboard, prompt, serta rencana produksi. Jangan mengaku telah merender video atau menguji mekanisme fisik jika hanya membuat dokumen.

## Ruang lingkup

Cocok untuk:

- Mesin: motor bakar, turbocharger, pompa, gearbox, kompresor, turbin.
- Mekanisme: ratchet, diferensial, kopling, rem, engsel, pegas, cam, linkage.
- Kendaraan dan robot: drone, RC, aktuator, suspensi, kemudi.
- Alat dan produk: bor, gembok, kamera, printer, kipas, dispenser.
- Benda tanpa mekanisme aktif: exploded view, struktur material, jalur perakitan, atau tur fitur.
- Fenomena tak terlihat: aliran udara/air, panas, gaya, torsi, getaran, medan, atau listrik—selama dapat divisualkan secara bertanggung jawab.

Tidak memprioritaskan cerita karakter, dialog, lip-sync, atau alur emosi.

## Input

Hanya satu input yang wajib: **nama mesin/benda atau mekanisme**.

Jika pengguna tidak menentukan pilihan lain, gunakan:

- Bahasa: mengikuti bahasa pengguna.
- Durasi: 48–56 detik.
- Format: 9:16, master 1080×1920, 30 fps.
- Gaya: realistic technical CGI dengan material bersih dan pencahayaan studio.
- Metode penjelasan: lima babak — hook → build → masalah → bukti → catch.
- VO: penjelasan singkat tanpa karakter.
- Musik: opsional.
- Harga, merek, dan CTA: tidak wajib, tetapi satu teaser episode berikutnya dianjurkan.

Jika mekanisme tidak diketahui pasti, pilih penjelasan tingkat konsep dan tandai bagian yang perlu diverifikasi. Jangan mengarang susunan komponen atau prinsip kerja.

## Prinsip utama

1. **Satu video, satu pertanyaan.** Contoh: “Bagaimana diferensial membuat dua roda berputar dengan kecepatan berbeda?”
2. **Janji di awal, bayar di akhir.** Pernyataan detik pertama wajib dijawab visual di babak 4.
3. **Fungsi menentukan shot.** Setiap shot harus menjelaskan bentuk, hubungan, gerak, aliran, atau hasil.
4. **Gerak harus punya sebab.** Jangan memutar semua komponen hanya agar terlihat menarik.
5. **Orientasi harus konsisten.** Penonton harus tahu bagian yang sedang dilihat setelah cut, zoom, atau cutaway.
6. **Satu aksi utama per shot.** Hindari beberapa gerakan penting yang berebut perhatian.
7. **Simplifikasi boleh, distorsi tidak.** Komponen boleh disembunyikan untuk kejelasan, tetapi jangan mengubah prinsip kerja.
8. **Wajib ada kegagalan dan catch.** Satu versi salah yang akibatnya terlihat, dan satu keterbatasan nyata di penutup.
9. **Visual konsep bukan bukti pengujian.** Bedakan model akurat, penyederhanaan, dan ilustrasi konsep.

## Dua jalur produksi

Skill ini bisa dipakai dengan dua cara, dan keduanya memakai angka yang sama.

**Jalur A — prompt untuk Muse.** Hasilnya paket produksi: naskah, storyboard, prompt per-shot, daftar aset, rencana edit, QC. Cocok bila videonya akan dibuat model generatif. Mulai dari [`muse/MUSE-PROMPT.txt`](muse/MUSE-PROMPT.txt).

**Jalur B — kode yang menggambar sendiri.** Hasilnya video yang benar-benar dirender: satu kanvas 1080×1920 (bisa diturunkan ke 720×1280), overlay ikut terekam, audio VO/musik ikut dicampur, dan bisa direkam di browser. Babak bukti dipotong menjadi delapan shot dengan kamera masing-masing — makro kontak gigi, potret roda, port masuk, aliran samping, port keluar — bukan satu adegan panjang. Three.js 0.160.0 disimpan lokal di `studio/vendor/`, tidak mengambil dari CDN. Kerangka yang sudah jadi ada di [`studio/`](studio/README.md) dengan satu episode utuh (pompa gigi, 48 detik, pola lima babak: hook → build → masalah → bukti → catch). Enam gaya visual awal sudah tertanam dan bisa dipilih di halaman — Cel-shaded, Miniatur halus, X-Ray neon, Blueprint, Retro pixel, Industrial — ditambah **tiga gaya PBR**: Studio PBR, Product commercial, Soft clay 3D. Rinciannya di [`studio/GAYA.md`](studio/GAYA.md). Cocok bila butuh hasil yang bisa diulang persis.

Aturan yang tidak berubah di kedua jalur: satu video satu pertanyaan mekanis, satu aksi per shot, jumlah komponen konsisten, teks dari editor bukan dari generator, dan visual generatif tidak diklaim sebagai bukti pengujian fisik.

## Pola lima babak

Ini bukan urutan shot, melainkan urutan **ketegangan**. Mekanisme yang benar saja tidak cukup: video yang hanya menjelaskan akan ditinggalkan di detik kedelapan. Yang menahan penonton adalah masalah yang diperlihatkan sebelum solusinya.

| Babak | Waktu (48–56 dtk) | Fungsi | Isi wajib |
|---|---|---|---|
| 1. Hook | 0–4 dtk | Menanam janji | Objek terlihat + satu pernyataan yang mengejutkan: tanpa katup, muat di telapak, $45 bukan $319 |
| 2. Build | 4–18 dtk | Memperkenalkan komponen lewat fungsi | Setiap komponen muncul **karena** masalah yang baru saja diperlihatkan, bukan sebagai daftar |
| 3. Masalah | 18–30 dtk | Menciptakan ketegangan | Satu hal yang gagal, salah arah, atau berlawanan intuisi — dan akibatnya terlihat |
| 4. Bukti | 30–40 dtk | Membayar janji hook | Perbaikan bekerja, sebelum-sesudah dari sudut yang sama |
| 5. Catch | 40–48 dtk | Menutup dengan jujur | Satu keterbatasan nyata + payoff + benih episode berikutnya |

Aturan pola:

1. **Hook harus dibayar.** Pernyataan di detik pertama wajib dijawab di babak 4. Kalau tidak bisa dijawab, jangan dipakai.
2. **Setiap komponen punya alasan.** Sebelum komponen ditampilkan, masalahnya sudah terlihat. Komponen yang tidak menyelesaikan masalah tidak masuk video.
3. **Wajib ada satu kegagalan.** Babak 3 tidak boleh dilewati. Putaran yang searah, aliran yang putus, casing yang bocor — satu saja, dengan akibat yang terlihat, bukan sekadar diucapkan.
4. **Wajib ada satu catch.** Tanpa keterbatasan, video terasa iklan. Sebut yang benar: cairan dengan partikel padat, baterai singkat, hasil lebih kasar dari alat komersial.
5. **Episode, bukan video tunggal.** Penutup menyebut apa yang datang berikutnya. Penonton punya alasan kembali.

### Rantai masalah, bukan rantai komponen

Rantai sebab-akibat biasa menjelaskan benda. Rantai masalah menjelaskan **mengapa benda ini perlu**:

```text
[MASALAH 1] → [KOMPONEN X menyelesaikannya] → [MASALAH BARU 2] → [KOMPONEN Y] → [HASIL TERLIHAT] → [KETERBATASAN]
```

Contoh:

```text
Tanpa katup, cairan bisa berbalik → dua gigi yang mengunci di tengah jadi katupnya
→ tapi gigi searah tidak memerangkap cairan → arah putaran harus berlawanan
→ aliran keluar stabil → tapi cairan dengan partikel padat bisa membuat gigi macet
```

Bandingkan dengan versi yang hanya menjelaskan, dan terasa datar: `input → gigi A berputar → gigi B berputar → cairan keluar`.

## Alur kerja wajib

### 1. Rumuskan janji, masalah, dan payoff

Tulis enam baris sebelum apa pun:

- **Janji (hook):** satu pernyataan yang membuat orang berhenti menggulir. Harus bisa dibayar di babak 4.
- **Masalah:** apa yang gagal atau berlawanan intuisi tanpa solusi ini?
- **Pertanyaan:** apa yang ingin dipahami penonton saat menonton?
- **Input:** gerak, energi, atau tindakan yang memulai mekanisme.
- **Proses:** 3–5 tahap perubahan di dalam objek.
- **Output:** gerak/fungsi akhir yang terlihat.
- **Catch:** satu keterbatasan nyata dari solusi ini.

Jika janji tidak dapat dibayar, atau masalahnya tidak dapat diperlihatkan dalam satu shot, konsepnya masih terlalu luas.

### 2. Buat model mekanisme sebelum menulis naskah

Susun tabel:

| Bagian | Fungsi | Gerak/aliran | Berinteraksi dengan | Status fakta |
|---|---|---|---|---|
| [Komponen] | [Fungsi] | Rotasi/translasi/statik/aliran | [Komponen lain] | Terverifikasi/disederhanakan/perlu cek |

Kemudian tulis dua rantai. Yang pertama menjelaskan benda; yang kedua menjelaskan mengapa benda itu perlu:

```text
RANTAI GERAK:     [INPUT] → [BAGIAN A BERGERAK] → [BAGIAN B MERESPONS] → [PROSES UTAMA] → [OUTPUT]
RANTAI MASALAH:   [MASALAH] → [BAGIAN X] → [MASALAH BARU] → [BAGIAN Y] → [HASIL] → [KETERBATASAN]
```

Urutan shot mengikuti rantai masalah. Rantai gerak dipakai untuk memastikan visualnya benar, bukan untuk menyusun cerita.

Aturan:

- Setiap komponen di rantai masalah harus menyelesaikan masalah yang sudah terlihat satu shot sebelumnya.
- Kalau sebuah komponen tidak menyelesaikan masalah apa pun, keluarkan dari video — walau bentuknya menarik.
- Tandai komponen yang disembunyikan, diperbesar, dibuat transparan, atau diperlambat.
- Jangan memakai istilah teknis yang tidak dipahami hanya agar terdengar meyakinkan.
- Untuk aliran, panas, gaya, dan listrik, jelaskan bahwa overlay adalah visualisasi, bukan selalu tampilan fisik yang terlihat mata.

### 3. Pilih bentuk visualisasi

Pilih satu sebagai tulang punggung; bentuk lain menjadi pendukung.

#### A. Cutaway / section view

Untuk memperlihatkan bagian dalam sambil mempertahankan konteks bentuk luar.

- Mulai dari objek utuh.
- Buka atau hilangkan satu sisi casing.
- Pertahankan posisi komponen lain.
- Jangan memotong bagian yang justru harus dijelaskan.

#### B. Exploded view

Untuk susunan, urutan rakitan, atau hubungan antarbagian.

- Pisahkan komponen sepanjang sumbu perakitan yang masuk akal.
- Jangan menebarkan komponen secara acak.
- Beri ruang kosong agar setiap bagian terbaca.
- Kembali menyusun komponen untuk menunjukkan hubungan akhir.

#### C. Operating cycle

Untuk menjelaskan urutan kerja.

- Gunakan 3–5 tahap, bukan puluhan langkah.
- Perlihatkan input dan output pada setiap tahap.
- Gunakan slow motion untuk kejadian cepat.
- Pertimbangkan loop mulus bila mekanismenya berulang.

#### D. Invisible-process overlay

Untuk aliran, gaya, panas, atau energi.

- Gunakan panah, garis aliran, warna, atau partikel secara konsisten.
- Bedakan warna untuk jenis aliran atau kondisi.
- Jangan memakai partikel bercahaya tanpa makna.
- Sertakan label editor bila warna perlu dijelaskan.

#### E. Failure–fix atau comparison

Untuk menunjukkan mengapa suatu desain dibutuhkan.

- Gunakan kamera, skala, dan kondisi yang sama.
- Ubah hanya satu variabel.
- Perlihatkan akibat tanpa bagian/fitur tersebut, lalu dengan bagian/fitur tersebut.

#### F. Object breakdown

Untuk benda yang tidak bergerak aktif.

- Eksterior → lapisan/material → susunan internal → fitur penentu → bentuk utuh.
- Jangan memaksakan siklus gerak pada benda statis.

### 4. Tulis naskah VO

Ikuti lima babak dari bagian **Pola lima babak**. Tabel ini versi operasionalnya untuk 50 detik:

| Waktu | Babak | Isi | Contoh pompa gigi |
|---|---|---|---|
| 0–4 dtk | Hook | Pernyataan mengejutkan + objek terlihat | “Pompa ini tidak punya katup. Hanya dua roda gigi.” |
| 4–18 dtk | Build | Komponen muncul karena masalah | “Cairan harus masuk dan tidak bisa berbalik. Dua gigi yang mengunci di tengah jadi katupnya.” |
| 18–30 dtk | Masalah | Kegagalan diperlihatkan, akibatnya terlihat | “Kalau kedua gigi berputar searah, cairan tidak terperangkap. Tidak ada yang keluar.” |
| 30–40 dtk | Bukti | Perbaikan bekerja, before-after | “Berlawanan arah, cairan naik di dua sisi dan keluar.” |
| 40–48 dtk | Catch | Keterbatasan + payoff + episode berikutnya | “Tapi cairan dengan partikel padat bisa membuat gigi macet.” |

Pedoman:

- Mulai sekitar 120–150 kata untuk 48–56 detik, lalu ukur dengan uji baca.
- Tulis VO lebih dulu, baru pecah menjadi shot. Jangan menyusun shot lalu menempelkan naskah.
- Gunakan kalimat aktif dan satu gagasan per kalimat.
- Gunakan pasangan istilah visual: “saat”, “kemudian”, “akibatnya”, “sebaliknya”, “tapi”.
- Sebut komponen ketika komponen itu terlihat, dan sebut fungsinya, bukan hanya namanya.
- Setiap kalimat di babak 3 harus memperlihatkan akibat, bukan hanya menyebut kesalahan.
- Harga, angka, dan statistik hanya digunakan bila relevan serta dapat dipertanggungjawabkan.
- Jika visual sudah cukup jelas, kurangi VO dan beri ruang untuk gerak.

Contoh pola kalimat per babak:

```text
Hook:     Tanpa [BAGIAN PENTING], [OBJEK] tetap [HASIL MENGEJUTKAN].
Build:    [MASALAH] muncul, jadi [BAGIAN A] [FUNGSI]. Tapi itu memunculkan [MASALAH BARU].
Masalah:  Kalau [KESALAHAN], [AKIBAT YANG TERLIHAT]. Beginilah hasilnya.
Bukti:    Dengan [PERBAIKAN], [AKIBAT BENAR] terlihat dari sudut yang sama.
Catch:    Tapi [KETERBATASAN]. Episode berikutnya: [TOPIK].
```

### 5. Susun storyboard dan timing

Buat 18–28 shot untuk 48–56 detik sebagai titik awal. Tambahkan shot hanya jika setiap shot punya fungsi.

Tabel wajib:

| ID | Babak | Waktu | VO | Tujuan penjelasan | Visual/aksi | Kamera/orientasi | Overlay | Prompt/aset | Transisi |
|---|---|---|---|---|---|---|---|---|---|

Urutan shot mengikuti lima babak, bukan urutan bagian mesin:

1. **Hook (babak 1):** objek yang sudah bekerja, atau bagian yang hilang. Satu pernyataan mengejutkan.
2. **Komponen pertama (babak 2):** masalahnya terlihat, lalu komponen yang menyelesaikannya masuk.
3. **Komponen berikutnya:** pola yang sama berulang — masalah baru, komponen baru.
4. **Kegagalan (babak 3):** versi salah dijalankan. Akibatnya harus terlihat, bukan hanya disebut.
5. **Perbaikan (babak 4):** versi benar dari sudut dan skala yang sama. Ini yang membayar hook.
6. **Bukti:** hasil akhir bekerja penuh, aliran/gerak stabil.
7. **Catch (babak 5):** satu keterbatasan nyata, lalu kembali ke objek utuh.
8. **Teaser:** satu baris episode berikutnya.

Aturan kontinuitas:

- Gunakan satu warna untuk satu komponen penting sepanjang video.
- Pertahankan arah sumbu dan orientasi objek kecuali perubahan kamera memang menjelaskan sesuatu.
- Shot kegagalan dan shot perbaikan wajib memakai sudut, skala, dan pencahayaan yang sama; kalau tidak, perbandingannya tidak terbaca.
- Gunakan match cut antara exterior dan cutaway dari posisi kamera yang sama.
- Jangan berpindah dari tampak depan ke belakang tanpa orientasi ulang.
- Gunakan ghost/transparan untuk konteks, tetapi pertahankan komponen aktif paling jelas.
- Jangan meminta video AI membuat tulisan penting; tambahkan label dan panah di editor.

### 6. Bangun konsistensi model

Sebelum membuat shot, buat:

1. **Model sheet:** tampak depan, samping, atas, dan tiga-perempat.
2. **Component map:** nama, warna, posisi, dan sumbu gerak komponen penting.
3. **Cutaway map:** bagian casing mana yang hilang dan bagian mana yang tetap.
4. **Motion map:** arah rotasi/translasi/aliran untuk setiap tahap.
5. **Master material:** jenis logam/plastik/kaca, roughness visual, dan pencahayaan.
6. **Keyframe awal-akhir:** untuk setiap gerakan yang berubah posisi.

Jika memakai AI:

- Gunakan master image yang sama sebagai referensi seluruh shot.
- Utamakan image-to-video daripada prompt text-to-video yang independen.
- Generate tanpa label atau tulisan.
- Periksa jumlah gigi, bilah, piston, roda, dan cabang jalur pada setiap hasil.
- Jangan menggunakan hasil yang bentuk mekanismenya berubah hanya karena gerakannya terlihat bagus.

### 7. Pilih gaya visual

#### Preset 1 — Miniature studio

Terinspirasi oleh bahasa visual referensi, tetapi bukan menyalin mereknya:

```text
clean miniature engineering diorama, light wooden workbench, subtle teal cutting mat, soft pastel pegboard background, realistic matte materials, soft diffused studio lighting, locked-off camera, generous negative space for editor-added captions
```

#### Preset 2 — Technical studio

```text
precision technical CGI, neutral light-gray studio, dark machined metal and selective teal accents, soft area lighting, crisp edges, realistic contact shadows, uncluttered composition, orthographic-like product visualization, no text, no logo
```

#### Preset 3 — X-ray schematic

```text
semi-transparent outer housing, clearly visible internal mechanism, restrained cyan flow lines and amber force highlights, dark neutral background, clean engineering visualization, consistent geometry, no decorative particles, no readable text, no logo
```

Pilih satu preset utama. Jangan mencampur miniature, fotorealistik industri, dan blueprint dalam satu video tanpa alasan.

#### Gaya yang sudah punya kode

Untuk jalur kode, ketiga preset di atas sudah tersedia sebagai pilihan yang lebih rinci di [`studio/GAYA.md`](studio/GAYA.md):

| Preset di sini | Gaya di studio | Catatan |
|---|---|---|
| Miniature studio | `mini`, `cel`, `clay` | `cel` bergaris tepi dan paling terbaca di ponsel; `clay` matte dan lembut |
| Technical studio | `industrial`, `pbr` | `pbr` memakai logam metalness 0.9, environment map, dan ACES |
| X-ray schematic | `xray` | Latar gelap, casing selalu tembus, garis sian menyala |
| — | `blueprint` | Untuk prinsip yang lebih penting daripada bentuk |
| — | `retro` | Penggambaran setengah resolusi dan garis pindai |
| — | `product` | Dark studio, aksen emas, clearcoat |

Gaya yang belum punya kode: hybrid footage + CGI dan macro laboratory. Keduanya di luar lingkup kode yang menggambar sendiri — hybrid butuh rekaman asli, macro butuh depth of field khusus. Jangan diklaim sudah ada.

### 8. Gunakan formula prompt per-shot

Struktur dasar:

```text
[FORMAT], [JENIS VISUALISASI], [OBJEK YANG SAMA DENGAN MODEL SHEET], [KOMPONEN AKTIF], [SATU AKSI DAN ARAHNYA], [KOMPONEN YANG TETAP], [ORIENTASI KAMERA], [MATERIAL/SET], [PENCAHAYAAN], [DURASI/LOOP], physically plausible motion, consistent geometry, no readable text, no logo, no watermark
```

Prompt exterior:

```text
Vertical 9:16 precision technical CGI of [OBJECT], matching the supplied model sheet exactly, complete exterior shown in three-quarter view, [VISIBLE FUNCTION] occurring once, locked camera, neutral studio, realistic materials and contact shadows, no internal parts changing position, no text, no logo, no watermark.
```

Prompt cutaway:

```text
Start from the exact same camera and object pose as the exterior reference. The [HOUSING SIDE] becomes transparent or is removed along [AXIS], revealing [INTERNAL PARTS] in their original positions. No other component moves during the reveal. Preserve scale, orientation, materials, and lighting. No text or logo.
```

Prompt exploded view:

```text
Vertical technical exploded view of [OBJECT]. Components separate only along their real assembly axes in this order: [ORDER]. Preserve every component's shape, color, scale, and orientation. Even spacing, no random floating pieces, fixed three-quarter camera, neutral background, no text or logo.
```

Prompt siklus mekanisme:

```text
Locked cutaway view of [MECHANISM]. [INPUT PART] rotates/translates [DIRECTION], causing [PART B] to [ACTION], then [PART C] to [ACTION]. Keep all other parts stationary unless mechanically connected. One complete physically plausible cycle over [DURATION], correct contact between parts, consistent geometry, no camera movement, no text or logo.
```

Prompt aliran/gaya:

```text
Semi-transparent cutaway of [OBJECT] matching the reference. Show [FLOW/FORCE] using restrained [COLOR] directional paths moving from [INPUT] to [OUTPUT], synchronized with [MOVING PART]. Keep paths inside valid channels/contact surfaces. No decorative particles, no text, no logo; add labels in the editor.
```

Prompt perbandingan:

```text
Two matched shots with identical object, camera, scale, lighting, and background. Shot A without [FEATURE]: [OBSERVABLE BEHAVIOR]. Shot B with [FEATURE]: only [FEATURE] changes, producing [OBSERVABLE RESULT]. No other geometry or motion changes, no text or logo.
```

Negative prompt opsional bila didukung alat:

```text
changing component count, morphing geometry, disconnected gears, impossible intersections, random rotation, reversed flow, duplicated shafts, melting metal, decorative particles, random camera orbit, flicker, text, logo, watermark
```

Gunakan hanya larangan yang relevan dengan shot.

### 9. VO, overlay, audio, dan edit

#### VO

- Rekam/generate VO sebelum final edit.
- Gunakan nada jelas dan ingin tahu, bukan dramatis berlebihan.
- Beri jeda saat cutaway terbuka dan saat hasil utama terlihat.
- Untuk siklus cepat, sebutkan jika video diperlambat.

#### Overlay

- Label maksimal 1–3 kata per komponen.
- Panah harus menunjuk ke bagian yang benar sepanjang gerak.
- Gunakan satu warna untuk input, satu untuk output, dan satu untuk komponen kunci.
- Tampilkan tahap seperti `1 — INPUT` hanya bila membantu.
- Semua teks dibuat di editor, bukan oleh generator video.
- Pertahankan subtitle maksimal dua baris dan di area aman UI.

#### Audio

- Musik opsional dan harus berlisensi.
- SFX mekanis boleh mengikuti kontak/gerakan, tetapi jangan menambahkan bunyi yang menyesatkan tentang cara kerja.
- Jaga VO tetap paling jelas.
- Jangan mengklaim audio sudah diperiksa jika belum didengar.

#### Edit

1. Buat radio cut dari VO.
2. Tempatkan exterior, reveal, tahap mekanisme, detail, dan output.
3. Gunakan match cut untuk mempertahankan orientasi.
4. Perlambat shot hanya jika tetap halus dan diberi konteks bila perlu.
5. Tambahkan panah, label, warna aliran, dan subtitle setelah picture lock.
6. Untuk loop, cocokkan posisi awal dan akhir semua komponen.
7. Ekspor master 1080×1920, H.264, 30 fps, AAC 48 kHz sesuai kemampuan alat.

## Output wajib

Saat skill dipanggil untuk paket lengkap, hasilkan:

1. **Janji, masalah, catch** — hook yang akan dibayar, satu kegagalan yang diperlihatkan, satu keterbatasan jujur.
2. **Konsep** — objek, satu pertanyaan, input-proses-output, durasi, gaya visual.
3. **Model mekanisme** — tabel komponen, hubungan, arah gerak, dan status verifikasi.
4. **Rantai masalah** — `[MASALAH] → [KOMPONEN] → [MASALAH BARU] → [KOMPONEN] → [HASIL] → [KETERBATASAN]`.
5. **Penyederhanaan** — bagian yang disembunyikan, diperbesar, dibuat transparan, atau diperlambat.
6. **Naskah VO** — per babak, jumlah kata, dan perkiraan durasi baca.
7. **Storyboard** — shot list ber-timing dengan babak dan tujuan penjelasan setiap shot.
8. **Prompt per-shot** — termasuk hook, build, shot kegagalan, shot perbaikan, dan catch.
9. **Daftar aset** — model sheet, component map, motion map, keyframe, overlay, VO, dan SFX.
10. **Rencana edit/audio** — urutan dari radio cut sampai ekspor.
11. **QC** — tandai hasil yang belum diperiksa; jangan menganggap semua item lulus.

Jika pengguna hanya meminta prompt atau storyboard, berikan bagian itu saja.

## Checklist QC

### Pola

- [ ] Hook di detik pertama berupa pernyataan yang bisa dibayar di babak 4.
- [ ] Setiap komponen menyelesaikan masalah yang sudah terlihat sebelumnya.
- [ ] Ada satu shot kegagalan, dan akibatnya terlihat — bukan hanya diucapkan.
- [ ] Shot kegagalan dan shot perbaikan memakai sudut, skala, dan cahaya yang sama.
- [ ] Ada satu catch jujur di babak 5.
- [ ] Penutup menyebut episode berikutnya.

### Mekanisme

- [ ] Input, proses, dan output dapat dijelaskan dalam satu rantai sebab-akibat.
- [ ] Arah rotasi, translasi, atau aliran konsisten.
- [ ] Komponen tidak saling menembus atau lepas tanpa sebab.
- [ ] Hanya komponen yang terhubung secara mekanis yang ikut bergerak.
- [ ] Jumlah dan bentuk bagian penting konsisten antar-shot.
- [ ] Bagian yang disederhanakan telah disebutkan.

### Penjelasan

- [ ] Objek dan hasilnya terlihat pada opening.
- [ ] Setiap shot mempunyai fungsi penjelasan.
- [ ] VO menyebut komponen saat komponen itu terlihat.
- [ ] Cutaway tidak menghilangkan bagian yang sedang dijelaskan.
- [ ] Perbandingan hanya mengubah satu variabel.
- [ ] Visual konsep tidak diklaim sebagai hasil pengujian fisik.

### Produksi

- [ ] Orientasi kamera dan objek mudah diikuti.
- [ ] Warna komponen dan overlay konsisten.
- [ ] Tidak ada tulisan acak dari generasi AI.
- [ ] Label/panah dibuat di editor dan menempel pada bagian yang benar.
- [ ] VO jelas dan SFX tidak menutupi narasi.
- [ ] Timing tabel sesuai durasi akhir.
- [ ] Jika looping, pose awal dan akhir cocok.

## Contoh pemanggilan

```text
Gunakan skill mechanism-object-reel.
Topik: cara kerja diferensial mobil.
Bahasa: Indonesia.
Durasi: 50 detik.
Gaya: technical studio dengan cutaway.
Hook: apa yang terjadi kalau roda kiri dan kanan dipaksa berputar sama cepat saat menikung.
Masalah: satu poros kaku membuat salah satu roda terseret.
Catch: diferensial terbuka membagi torsi ke roda yang paling mudah berputar.
Buat rantai masalah, naskah VO, storyboard lima babak, prompt per-shot, overlay, dan QC.
Sederhanakan komponen pendukung, tetapi jangan mengubah prinsip kerja.
```

```text
Gunakan skill mechanism-object-reel untuk visualisasi mekanisme gembok saat kunci diputar.
Tanpa VO. Durasi 20 detik dan seamless loop.
Gunakan exterior → cutaway → gerak pin → plug berputar → kembali ke exterior.
Buat prompt image-to-video dan keyframe awal-akhir untuk setiap shot.
```

```text
Gunakan skill mechanism-object-reel untuk exploded view sebuah headphone.
Fokus pada susunan earcup, driver, magnet, diaphragm, dan housing.
Tanpa harga, tanpa karakter, tanpa CTA.
Jelaskan urutan perakitan dan fungsi tiap lapisan secara singkat.
```
