# Setup Blender MCP dan Render

Panduan ini memakai proyek resmi **MCP for Blender** (`mcp-for-blender`, sebelumnya `blender-mcp`). Ini integrasi pihak ketiga, bukan bagian resmi Blender Foundation.

- Repositori: https://github.com/ahujasid/mcp-for-blender
- Situs: https://mcp-for-blender.com/
- Lisensi server: GPL-3.0

## 1. Arsitektur

```text
Aplikasi AI dengan dukungan MCP lokal
        │  stdio
        ▼
Server mcp-for-blender
        │  localhost:9876
        ▼
Add-on "MCP for Blender"
        │
        ▼
Blender: modeling, animasi, render
```

Server resmi berjalan **lokal** melalui stdio. Add-on membuka socket pada `localhost:9876`. Tidak ada autentikasi pada socket tersebut.

## 2. Prasyarat

- Blender 3.0 atau lebih baru.
- Python 3.10 atau lebih baru.
- `uv` sebagai package manager.
- Aplikasi MCP client yang mendukung server lokal, misalnya Claude Desktop, Codex, Cursor, VS Code, OpenCode, atau Antigravity.

### Instal uv

macOS:

```bash
brew install uv
```

Windows PowerShell:

```powershell
winget install --id=astral-sh.uv -e
```

Linux:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Jangan memakai `pip install uv`; gunakan installer resmi agar perintah `uvx` tersedia.

## 3. Instalasi otomatis

Jalankan:

```bash
uvx mcp-for-blender setup
```

Perintah ini dapat:

- mendeteksi MCP client,
- menambahkan entri `blender`,
- memasang add-on ke folder Blender,
- menyimpan cadangan konfigurasi sebelum mengubahnya.

Setelah selesai:

1. Tutup sepenuhnya aplikasi AI, lalu buka lagi.
2. Buka Blender.
3. Masuk ke **Edit → Preferences → Add-ons**.
4. Aktifkan **Interface: MCP for Blender**.
5. Di viewport 3D tekan `N`, buka tab **MCP for Blender**, lalu nyalakan server jika belum berjalan.

## 4. Konfigurasi manual

Contoh untuk Claude Desktop (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "blender": {
      "command": "uvx",
      "args": ["mcp-for-blender"]
    }
  }
}
```

Codex:

```toml
[mcp_servers.blender]
command = "uvx"
args = ["mcp-for-blender"]
```

Jika aplikasi GUI tidak menemukan `uvx`, gunakan path absolut hasil `which uvx` atau `where uvx`. Setelah mengubah konfigurasi, tutup dan buka ulang aplikasi AI sepenuhnya.

Untuk mesin dengan conda/pyenv, pin Python:

```json
{
  "mcpServers": {
    "blender": {
      "command": "uvx",
      "args": ["--python", "3.11", "mcp-for-blender"],
      "env": { "UV_PYTHON_PREFERENCE": "only-managed" }
    }
  }
}
```

## 5. Memasang add-on secara manual

Jika setup otomatis gagal:

```bash
uvx mcp-for-blender install-addon
```

Lalu di Blender:

1. **Edit → Preferences → Add-ons**.
2. Cari **MCP for Blender**.
3. Jika belum muncul, klik **Install…** dan pilih `addon.py` dari repositori.
4. Aktifkan add-on.
5. Tekan `N` di viewport dan buka tab **MCP for Blender**.

## 6. Menguji koneksi

Di aplikasi MCP client, minta:

```text
Gunakan MCP Blender. Tampilkan ringkasan scene, jumlah objek, kamera aktif, dan versi Blender. Jangan mengubah apa pun.
```

Jika berhasil, lanjutkan dengan blokout kecil sebelum render.

## 7. Memakai scene contoh

Berkas `gear_pump_scene.py` membuat:

- set miniature studio sederhana,
- housing cutaway,
- dua gear 12 gigi,
- pipa inlet/outlet,
- animasi loop 96 frame,
- kamera portrait,
- material dan pencahayaan dasar,
- konfigurasi output 9:16.

Buka Blender, buka **Scripting → Text Editor**, buat teks baru, tempel isi berkas, lalu klik **Run Script**. Script tidak langsung merender; ia membangun scene agar dapat diperiksa lebih dulu.

Melalui MCP, minta agen:

```text
Jalankan scene gear pump dari berkas gear_pump_scene.py di Blender.
Tampilkan ringkasan scene dan render still 540×960.
Jangan render animasi penuh sampai saya menyetujui hasil still.
```

Setelah still disetujui:

```text
Render animasi frame 1–96 pada 1080×1920, 24 fps, EEVEE.
Simpan MP4 di folder renders. Laporkan estimasi waktu dan ukuran file.
```

## 8. Batas FreeMilk

FreeMilk menambahkan MCP melalui **Integrations → Add MCP Server** dan hanya menerima server **remote HTTPS**. Server Blender resmi berjalan lokal melalui stdio; alamat `localhost` juga tidak dapat dipakai.

Jadi ada dua jalur:

### Jalur A — MCP client lokal

Gunakan Claude Desktop, Codex, Cursor, atau client MCP lokal lain yang tersambung ke Blender. FreeMilk dipakai untuk membuat konsep, shot list, dan perintah. Render dijalankan oleh client lokal tersebut.

### Jalur B — endpoint HTTPS

Diperlukan MCP bridge HTTPS yang aman di komputer yang sama dengan Blender. Jangan membuka port `9876` ke internet secara langsung. Endpoint harus memiliki autentikasi, pembatasan akses, dan hanya mengekspos alat yang diperlukan.

Tanpa endpoint HTTPS tersebut, Integrations FreeMilk belum dapat terhubung langsung ke Blender.

## 9. Keamanan

- `execute_blender_code` dapat menjalankan Python arbitrer di Blender.
- Simpan pekerjaan sebelum meminta perubahan besar.
- Jangan mengaktifkan akses remote pada add-on kecuali benar-benar diperlukan.
- Jangan memakai `0.0.0.0` untuk koneksi publik.
- Jangan menaruh API key di file `.blend`.
- Tinjau perintah yang memakai layanan berbayar seperti render cloud atau generator aset.
- Batasi biaya render sebelum meminta render cloud.

## 10. Masalah umum

| Masalah | Solusi |
|---|---|
| `spawn uvx ENOENT` | Gunakan path absolut `uvx` atau bungkus dengan `cmd /c` di Windows |
| Add-on tidak muncul | Restart Blender; periksa folder add-on; pasang manual `addon.py` |
| MCP tidak menemukan Blender | Pastikan tab MCP aktif dan server berjalan; cek port 9876 |
| Timeout | Pecah pekerjaan menjadi langkah lebih kecil |
| Render lambat | Gunakan preview 540×960, turunkan samples, atau render frame tertentu |
| Hasil gelap/terang | Periksa exposure, kekuatan area light, dan color management |
| Koneksi dari aplikasi lain gagal | Pastikan server hanya satu instance dan konfigurasi menunjuk port yang benar |

## 11. Checklist sebelum render penuh

- [ ] Scene pengguna tidak terhapus.
- [ ] File `.blend` sudah disimpan.
- [ ] Kamera portrait dan framing sudah diperiksa.
- [ ] Jumlah dan bentuk komponen konsisten.
- [ ] Satu siklus animasi sudah diuji.
- [ ] Frame awal dan akhir loop cocok.
- [ ] Still 540×960 sudah disetujui.
- [ ] Resolusi, frame rate, dan durasi benar.
- [ ] Lokasi output dan ruang disk sudah jelas.
- [ ] Tidak ada layanan berbayar tanpa persetujuan.
