# Templat Episode — lima babak

Satu halaman per episode. Isi sebelum menulis naskah atau membuat shot. Templat ini yang membuat video terasa punya ketegangan, bukan hanya benar.

## 1. Kartu episode

```text
Objek:
Durasi: (48–56 dtk)

JANJI (hook, 0–4 dtk):
  Satu pernyataan mengejutkan yang bisa dibayar di babak 4.
  Contoh: "Pompa ini tidak punya katup. Hanya dua roda gigi."

MASALAH 1 (dipakai di build):
  Apa yang gagal tanpa solusi ini?

KOMPONEN X:
  Menyelesaikan masalah 1 dengan cara:

MASALAH 2 (muncul akibat solusi 1):
  ...

KOMPONEN Y:
  Menyelesaikan masalah 2 dengan cara:

KEGAGALAN (babak 3, wajib):
  Versi salah: 
  Akibat yang terlihat: 

PERBAIKAN (babak 4, wajib):
  Yang berubah hanya: 
  Hasil yang terlihat: 

CATCH (babak 5, wajib):
  Satu keterbatasan nyata: 

TEASER:
  Episode berikutnya: 
```

## 2. Rantai masalah

```text
[MASALAH 1] → [KOMPONEN X] → [MASALAH 2] → [KOMPONEN Y] → [HASIL] → [KETERBATASAN]
```

Uji cepat: hapus satu komponen dari rantai. Kalau cerita tetap utuh, komponen itu tidak perlu ada di video.

## 3. Pemetaan waktu

| Babak | 48 dtk | 56 dtk | Isi |
|---|---:|---:|---|
| Hook | 0–4 | 0–5 | Objek bekerja + pernyataan |
| Build | 4–18 | 5–22 | Komponen lewat fungsi, dua masalah |
| Masalah | 18–30 | 22–36 | Versi salah dijalankan |
| Bukti | 30–40 | 36–47 | Versi benar, sudut sama |
| Catch | 40–48 | 47–56 | Keterbatasan + teaser |

## 4. Aturan yang tidak boleh dilanggar

1. Shot kegagalan dan shot perbaikan memakai kamera, skala, dan cahaya yang sama. Tanpa itu, perbandingan tidak terbaca dan babak 3–4 kehilangan gunanya.
2. Kegagalan harus **terlihat** sebagai gerak atau hasil, bukan hanya diucapkan narator.
3. Catch harus nyata dan spesifik. "Tidak selalu sempurna" bukan catch.
4. Satu episode satu janji. Dua janji berarti tidak ada yang dibayar.
5. Teaser menyebut topik, bukan "tunggu video selanjutnya".

## 5. Contoh terisi

Lihat [`pompa-gigi.md`](pompa-gigi.md) — episode yang sama dengan yang dirender di [`../studio/`](../studio/README.md), jadi angka dan waktunya bisa dibandingkan langsung dengan kode.
