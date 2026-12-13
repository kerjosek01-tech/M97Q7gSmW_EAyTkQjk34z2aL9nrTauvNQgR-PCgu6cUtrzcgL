# Cloudflare Pages — Facebook Preview + Redirect Instagram

## Perilaku

- Facebook preview crawlers (`facebookexternalhit` dan `Facebot`): mengambil HTML homepage dengan HTTP 200 (selama aset homepage tersedia) dan membaca metadata Open Graph/Twitter.
- Saat Facebook meminta file gambar seperti `preview.webp` atau `favicon.webp`, request diteruskan ke static asset Cloudflare Pages agar file gambar aslinya dikirim.
- Pengunjung manusia: HTTP 302 ke `https://www.instagram.com/`.
- Bot/crawler selain Facebook: tidak diblokir; request diarahkan dengan HTTP 302 ke Instagram, sama seperti pengunjung non-Facebook lainnya.
- Redirect dilakukan di server, bukan JavaScript. JavaScript ON maupun OFF tidak mengubah hasil.
- Metode selain GET/HEAD: HTTP 405.

## Metadata dan URL contoh

Edit `index.html`, lalu ganti:

- `https://example.com/` pada `canonical` dan `og:url` dengan URL domain website Anda.
- `https://example.com/preview.webp` dengan URL publik gambar preview WebP.
- `https://example.com/favicon.webp` dengan URL publik favicon WebP.

File gambar harus benar-benar tersedia dan dapat diakses publik melalui HTTPS. Jika menggunakan file lokal, letakkan `preview.webp` dan `favicon.webp` di root project. Gambar preview menggunakan ukuran contoh 1200 × 630. Pastikan server mengembalikan HTTP 200 dan `Content-Type: image/webp`.

Jika preview WebP tidak tampil di platform/perangkat tertentu, gunakan JPG atau PNG untuk `og:image`, karena dukungan format preview dapat berbeda.

Sesuaikan `title`, `description`, `og:title`, dan `og:description` dengan konten yang ingin ditampilkan.

## Struktur repository

Letakkan isi project langsung di root repository:

    index.html
    preview.webp       # tambahkan gambar preview milik Anda
    favicon.webp       # tambahkan favicon milik Anda
    functions/
      [[path]].js
    README.md

File gambar tidak disertakan karena Anda belum memberikan file gambar; tambahkan sendiri dan pastikan nama/path cocok dengan URL metadata.

## Pengaturan Cloudflare Pages

Gunakan **Cloudflare Pages**:

- Framework preset: `None`
- Build command: kosong
- Build output directory: `.`
- Root directory / Path: `/`
- Production branch: branch utama repository, biasanya `main`

Folder `functions/` harus berada di root project. Setelah commit/push ke GitHub, tunggu deployment Pages selesai.

Jangan gunakan `npx wrangler deploy` untuk menerbitkan project Pages ini sebagai Worker biasa.

## Catatan teknis

- `functions/[[path]].js` adalah catch-all Pages Function.
- Facebook crawler dengan URL halaman tanpa ekstensi akan menerima homepage dari `env.ASSETS.fetch()`, sehingga metadata di `index.html` dapat dibaca.
- Request file berekstensi dari Facebook (misalnya `.webp`, `.png`, `.jpg`, `.ico`, `.css`, atau `.js`) diteruskan ke static assets.
- User-Agent selain Facebook tidak dianalisis untuk pemblokiran. Semua request tersebut menerima HTTP 302 ke Instagram, termasuk bot/crawler lain.
- HTTP 302 adalah redirect sementara. Redirect dilakukan di server sehingga tidak membutuhkan JavaScript.
- Setelah deploy, uji URL menggunakan Facebook Sharing Debugger dan minta Facebook mengambil ulang metadata. Pastikan URL `preview.webp` dapat dibuka langsung sebagai gambar.
