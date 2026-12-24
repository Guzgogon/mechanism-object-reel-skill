# Gaya visual studio

Enam gaya yang sudah tertanam di `studio/main.js` dan bisa dipilih langsung di halaman (baris pil di bawah tombol Ulangi/Jeda/Rekam). Semua gaya memakai geometri dan timeline yang sama — yang berubah hanya palet, cahaya, garis tepi, latar, tingkat keterbukaan casing, dan olahan gambar.

## Daftar

| id | Nama | Karakter | Cocok untuk |
|---|---|---|---|
| `cel` | Cel-shaded | Warna rata 4 tingkat, garis tepi gelap, meja kayu, mat teal terang | Penjelasan yang harus terbaca di ponsel, gaya default |
| `mini` | Miniatur halus | Tanpa garis tepi, cahaya lembut, warna pastel agak pudar | Kesan diorama studio mini, lebih lembut untuk konten edukasi |
| `xray` | X-Ray neon | Latar gelap, garis tepi sian menyala, roda gigi sian dan magenta, casing selalu terbuka | Mekanisme tersembunyi, aliran fluida, listrik, panas |
| `blueprint` | Blueprint | Biru tua, garis putih, objek pucat, meja disembunyikan | Diagram konsep, penjelasan prinsip, slide teknis |
| `retro` | Retro pixel | Digambar pada setengah resolusi lalu diperbesar, garis pindai, palet hijau-tua | Gaya permainan lama, konten ringan, humor teknis |
| `industrial` | Industrial | Kontras tinggi, logam kuningan dan baja, meja cokelat tua, garis tepi tipis | Alat kerja nyata, bengkel, mesin industri |

Catatan jujur: keenam gaya ini tetap memakai `MeshToonMaterial`. Yang berubah adalah palet, pencahayaan, garis, latar, transparansi casing, dan olahan gambar 2D. Ini **bukan** perpindahan ke material PBR/fotorealistis.

## Bagaimana satu gaya didefinisikan

Setiap entri di objek `STYLES` pada `main.js` berisi:

| Kunci | Arti |
|---|---|
| `bg`, `fogNear`, `fogFar` | Warna latar dan kabut |
| `roles` | Warna per peran material: `bench`, `mat`, `back`, `front`, `gearABody`, `gearATooth`, `portIn`, dan seterusnya |
| `line`, `lineSoft` | Warna dan kepekatan garis tepi |
| `outline` | Garis tepi ditampilkan atau tidak |
| `lights` | Intensitas `hemi`, `key`, `rim`, `fill` |
| `bench`, `boardTexture`, `boardColor` | Meja dan mat ditampilkan atau tidak; tekstur pegboard atau warna rata |
| `shadows` | Bayangan aktif atau tidak |
| `open` | Keterbukaan minimum casing (0 = tertutup sampai babak BUKA, 0.62 = selalu tembus) |
| `pixel`, `scanlines` | Penggambaran pada resolusi lebih rendah dan garis pindai |
| `flow` | Warna partikel aliran untuk keadaan `right` dan `wrong` |
| `ui` | Warna overlay: panel, garis, teks, aksen, peringatan, chip, subtitle, bar progres |

Menambah gaya baru berarti menambah satu entri di `STYLES` dan satu id di `STYLE_ORDER`; tombolnya muncul sendiri di halaman. Tidak ada angka geometri yang perlu disentuh.

## Memilih gaya per topik

Aturan yang dipakai supaya tidak mencampur gaya dalam satu video:

1. **Benda dengan bagian dalam yang menjelaskan fungsi** (pompa, gearbox, rem) → `cel` atau `xray`.
2. **Prinsip yang lebih penting daripada bentuk** (diferensial, katup, tuas) → `blueprint`.
3. **Benda kerja nyata** (bor, kunci pas, mesin bengkel) → `industrial`.
4. **Konten ringan atau untuk pemula** → `mini` atau `retro`.
5. Satu video, satu gaya. Mengganti gaya di tengah video hanya boleh bila perubahannya menjelaskan sesuatu (misalnya cutaway memakai `xray` sementara bagian luar `cel`), dan itu harus disebut di laporan.

## Yang belum diimplementasikan

Katalog di [`../references/KATALOG-REFERENSI.md`](../references/KATALOG-REFERENSI.md) menyebut sepuluh gaya. Empat yang belum punya kode di studio ini:

| Gaya di katalog | Alasan belum ada |
|---|---|
| Soft clay 3D | Butuh geometri membulat dan material matte tanpa garis — bukan sekadar ganti warna |
| Product commercial | Butuh material PBR, refleksi, dan environment map |
| Hybrid footage + CGI | Butuh rekaman asli sebagai lapisan dasar |
| Macro laboratory | Butuh kedalaman bidang dan pencahayaan khusus, bukan palet |

Menambahkan keempatnya berarti mengubah mesin material, bukan menambah entri `STYLES`. Sebutkan itu di laporan bila diminta.
