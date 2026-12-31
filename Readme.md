![Banner](assets/images/banner_menu.jpg)

# Rikka Bot 🌸

Bot WhatsApp pribadi dengan karakter **Rikka Inohana**, dibuat dengan Node.js dan [Baileys](https://github.com/WhiskeySockets/Baileys). Proyek eksperimen untuk belajar, masih terus dikembangkan.

> Modifikasi dari [Ryzumi-WABot-V2](https://github.com/ShirokamiRyzen/Ryzumi-WABot-V2) karya **ShirokamiRyzen**.

## ✨ Fitur

| Fitur | Contoh | Catatan |
|---|---|---|
| Menu banner bertombol | `.menu` | Tombol mungkin tidak tampil di WhatsApp Web |
| Stiker | `.sticker` | Butuh FFmpeg |
| Downloader | `.tiktok <link>` | Butuh API key Ryzumi |
| Ngobrol dengan AI | `.ai halo` | Butuh API key Gemini |

Sebagian fitur lain di menu bergantung pada paket API Ryzumi, jadi bisa saja belum aktif.

## 📦 Kebutuhan

- Node.js 22 LTS atau lebih baru
- Git, FFmpeg, ImageMagick
- Satu nomor WhatsApp cadangan untuk bot

## 🚀 Instalasi (Windows)

```powershell
winget install -e --id Gyan.FFmpeg
scoop install imagemagick

git clone https://github.com/ClaireFearless/Rikka-Bot.git
cd Rikka-Bot
npm install
copy .env.example .env
notepad .env
```

Bagian `.env` yang perlu diisi:

```dotenv
BOT_NUMBER="628xxxxxxxxxx"
OWNER_NUMBER="628xxxxxxxxxx"
BOT_NAME="Rikka Inohana"
DB_DRIVER="sqlite3"

# Downloader, search, dll. (https://api.ryzumi.net)
API_RYZUMI="https://api.ryzumi.net"
RYZUMI_KEY=""

# AI (https://aistudio.google.com)
OPENAI_BASE_URL="https://generativelanguage.googleapis.com/v1beta/openai"
OPENAI_API_KEY=""
AI_AUTO_MODELS="gemini-3.5-flash-lite,gemini-3.1-flash-lite"
```

Jalankan:

```powershell
npm start
```

Scan QR dengan nomor bot lewat **Perangkat Tertaut**, lalu kirim `.daftar` dan `.menu`.

## ⚠️ Perhatian

- Baileys bukan library resmi WhatsApp, jadi nomor bot berisiko diblokir.
- Jangan commit `.env`, folder `sessions`, atau file database.
- Jangan kirim data pribadi ke fitur AI. Pada paket gratis, isi chat dapat dipakai Google untuk meningkatkan produknya.

## 🛠️ Menambah Plugin

Buat file di `plugins/<kategori>/`, misalnya `plugins/misc/misc-halo.js`. Plugin dimuat otomatis tanpa restart.

```javascript
export default {
    command: ['halo'],
    category: 'misc',
    description: 'Menyapa Rikka',
    async execute(sock, m, msgData) {
        await msgData.reply(`Halo, ${msgData.pushName} kak!`);
    }
};
```

## 📝 Lisensi dan Kredit

Source code mengikuti [MIT License](LICENSE), dengan hak cipta asli milik **Ryzumi Network**.

Lisensi tersebut **tidak berlaku** untuk artwork, karakter, serta aset visual dan suara milik Ryzumi Network, termasuk yang di-host di `r1.ryzumi.net`. Aset itu tidak boleh dipakai ulang tanpa izin tertulis.