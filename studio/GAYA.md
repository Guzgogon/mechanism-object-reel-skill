# Gaya visual studio

Sembilan gaya tertanam di `studio/main.js` dan bisa dipilih langsung di halaman (baris pil di bawah tombol Ulangi/Jeda/Rekam). Semua gaya memakai geometri dan timeline yang sama.

## Daftar

| id | Nama | Jenis material | Karakter | Cocok untuk |
|---|---|---|---|---|
| `cel` | Cel-shaded | Toon | Warna rata 4 tingkat, garis tepi gelap, meja kayu, mat teal | Penjelasan yang harus terbaca di ponsel, gaya default |
| `mini` | Miniatur halus | Toon | Tanpa garis tepi, cahaya lembut, warna pastel | Diorama studio mini |
| `xray` | X-Ray neon | Toon | Latar gelap, garis sian menyala, casing selalu terbuka | Mekanisme tersembunyi, aliran fluida |
| `blueprint` | Blueprint | Toon | Biru tua, garis putih, meja disembunyikan | Prinsip yang lebih penting daripada bentuk |
| `retro` | Retro pixel | Toon | Setengah resolusi, garis pindai, palet hijau | Konten ringan, gaya permainan lama |
| `industrial` | Industrial | Toon | Kontras tinggi, logam kuningan dan baja | Alat kerja nyata, bengkel |
| `pbr` | Studio PBR | Standard | Logam sesungguhnya: metalness 0.95, roughness 0.2, environment map, ACES | Produk, mesin, tampilan teknis studio |
| `product` | Product commercial | Physical + clearcoat | Latar gelap, aksen emas, kilau sinematik | Format iklan, objek premium |
| `clay` | Soft clay 3D | Standard matte | Metalness nol, roughness tinggi, warna pastel, tanpa garis | Penjelasan pemula, kesan tanah liat |

## Jalur PBR

Tiga gaya terakhir adalah jalur PBR. Yang berbeda dari enam gaya toon:

- **Material diganti, bukan hanya diwarnai.** Mesh dipetakan ke perannya (`ROLE_MESHES`), lalu saat gaya PBR aktif setiap mesh memakai `MeshStandardMaterial` atau `MeshPhysicalMaterial` untuk perannya. Kembali ke gaya toon, mesh mendapat kembali material toon-nya.
- **Environment map dibuat sendiri.** Tidak ada berkas HDRI. `ensureEnv()` menggambar peta ekuirektangular 1024×512 di kanvas: langit terang, lantai gelap, panel keras putih, satu strip hangat. Lalu diubah jadi cubemap ter-PMREM. Bagian gelap itu wajib — environment yang serba terang membuat logam memantulkan abu-abu rata dan terlihat matte.
- **`scene.environment` + `ACESFilmicToneMapping`.** Saat gaya toon aktif, environment dimatikan dan tone mapping kembali `NoToneMapping`. Mengganti tone mapping memicu `needsUpdate` pada semua material.
- **Sifat material per peran ada di `PBR_PROPS`.** Logam (base, stand, back, gigi, poros, port) memakai metalness 0.9–0.95, roughness 0.15–0.25, `envMapIntensity` 2.0–2.3. Kayu dan mat metalness 0. Bagian `front` non-logam roughness 0.03 supaya casing terbaca kaca, dan transparansinya tetap dikendalikan `updateCasing()` lewat `frontActive`.
- **Gaya `clay` memakai jalur yang sama dengan `flat: true`** — metalness dipaksa 0 dan roughness ≥ 0.82, `envMapIntensity` 0.35.

### Batas jalur PBR ini

Diukur dari kanvas 1080×1920 pada t=33:

| Gaya | Rata-rata luminans | Piksel >240 di area roda gigi | Kesan |
|---|---:|---:|---|
| `pbr` | ~134 | 0,01 % | Logam satin: muka atas terang, sisi gelap; belum ada kilau tajam |
| `product` | ~43 | 0,03 % | Kilau ada tapi halus; latar gelap |
| `clay` | ~163 | 0 % | Matte, sesuai tujuan |

Yang belum: HDRI sungguhan, normal/roughness map, kaca transmissif (`transmission` belum dipakai — casing transparan lewat opacity), dan bayangan lembut berbayang halus. Untuk mendekati foto produk, urutan kerjanya: ganti `ensureEnv()` dengan HDRI 1k–2k, tambah `transmission` pada `front` di gaya `product`, lalu naikkan `toneMappingExposure` di atas 1,3.

Biaya performa jalur PBR di perangkat ini praktis sama dengan toon: 5,4 ms/frame vs 5,2 ms/frame untuk `__engine` pada 1080×1920.

## Bagaimana satu gaya toon didefinisikan

Entri di `STYLES` berisi:

| Kunci | Arti |
|---|---|
| `bg`, `fogNear`, `fogFar` | Warna latar dan kabut |
| `roles` | Warna per peran material: `bench`, `mat`, `back`, `front`, `gearABody`, `gearATooth`, `portIn`, dan seterusnya |
| `kind` | `toon` (bawaan), `std`, atau `phys` |
| `flat`, `env`, `exposure` | Untuk jalur PBR |
| `line`, `lineSoft`, `outline` | Garis tepi |
| `lights` | Intensitas `hemi`, `key`, `rim`, `fill` |
| `bench`, `boardTexture`, `boardColor` | Meja dan mat; tekstur pegboard atau warna rata |
| `shadows` | Bayangan aktif atau tidak |
| `open` | Keterbukaan minimum casing (0.62 = selalu tembus) |
| `pixel`, `scanlines` | Penggambaran resolusi rendah dan garis pindai |
| `flow` | Warna partikel aliran untuk keadaan `right` dan `wrong` |
| `ui` | Warna overlay: panel, garis, teks, aksen, peringatan, chip, subtitle, progres |

Menambah gaya baru berarti menambah satu entri di `STYLES` dan satu id di `STYLE_ORDER`; tombolnya muncul sendiri. Gaya PBR baru cukup menyebut `kind` dan palet; properti material per peran diambil dari `PBR_PROPS`.

## Yang belum diimplementasikan

Dari sepuluh gaya di [`../references/KATALOG-REFERENSI.md`](../references/KATALOG-REFERENSI.md), dua belum ada:

| Gaya di katalog | Alasan belum ada |
|---|---|
| Hybrid footage + CGI | Butuh rekaman asli sebagai lapisan dasar — di luar lingkup kode yang menggambar |
| Macro laboratory | Butuh depth of field dan pencahayaan makro khusus |

Delapan lainnya sudah terwakili: miniature (`cel`, `mini`, `clay`), technical (`industrial`), x-ray (`xray`), blueprint (`blueprint`), cut-paper (`retro`), dan product commercial (`product`, `pbr`).

## Memilih gaya per topik

1. **Benda dengan bagian dalam yang menjelaskan fungsi** → `cel` atau `xray`.
2. **Prinsip lebih penting daripada bentuk** → `blueprint`.
3. **Benda kerja nyata** → `industrial` atau `pbr`.
4. **Konten pemula** → `mini` atau `clay`.
5. **Kesan iklan / objek premium** → `product`.
6. Satu video, satu gaya. Mengganti gaya di tengah video hanya bila perubahannya menjelaskan sesuatu, dan itu disebut di laporan.
