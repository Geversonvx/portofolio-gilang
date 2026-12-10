# Portofolio Gilang Putra Firmansyah

Situs portofolio statis (HTML + CSS + JavaScript biasa, tanpa build, tanpa dependensi).
Dua bahasa (Indonesia default, English lewat tombol ID/EN), tema gelap/terang, responsif.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Seluruh konten (teks Indonesia) |
| `i18n.js` | Terjemahan Inggris |
| `config.js` | Email, GitHub, dan nama file CV |
| `CV-Gilang-Putra-Firmansyah.pdf` | CV yang dibuka tombol "Lihat & unduh CV" |
| `style.css`, `script.js` | Tampilan dan interaksi |
| `og.png`, `favicon.svg` | Gambar pratinjau saat tautan dibagikan, dan ikon tab |
| `vercel.json`, `robots.txt` | Pengaturan Vercel dan mesin pencari |

## 1. Kontak dan CV (sudah terisi)

`config.js` sudah berisi email, GitHub, dan CV Anda:

```js
const SITE_CONFIG = {
  email: "gilanggv99@gmail.com",
  github: "https://github.com/Geversonvx",
  cv: "CV-Gilang-Putra-Firmansyah.pdf",
  skripsiRepo: ""   // opsional: tautan repo skripsi; kosong = tombol disembunyikan
};
```

Tombol **Lihat & unduh CV** membuka file `CV-Gilang-Putra-Firmansyah.pdf` di tab baru
(browser menampilkan CV-nya; unduh lewat ikon di penampil PDF).
Untuk memperbarui CV, timpa file PDF itu dengan nama yang sama.

> Perhatian: PDF CV memuat nomor telepon Anda, dan PDF di situs bersifat publik.
> Jika tidak ingin nomor tampil, buat versi PDF tanpa nomor sebelum deploy.

## 2. Deploy ke Vercel

**Cara A — lewat GitHub (disarankan, update otomatis)**
1. Buat repositori baru di GitHub, unggah seluruh isi folder ini (`index.html` harus berada di akar repositori).
2. Buka <https://vercel.com/new>, login, pilih **Import** pada repositori tadi.
3. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory. Klik **Deploy**.
4. Setiap kali Anda mengubah file dan `git push`, Vercel otomatis memperbarui situs.

**Cara B — lewat terminal**
```bash
npm i -g vercel
cd folder-portofolio
vercel login
vercel --prod
```

## 3. Setelah punya alamat Vercel

Agar pratinjau (gambar) muncul saat tautan dibagikan di LinkedIn/WhatsApp, ubah dua baris ini di `index.html`
menjadi alamat penuh, contoh `https://nama-anda.vercel.app/og.png`:

```html
<meta property="og:image" content="/og.png">
<meta name="twitter:image" content="/og.png">
```

## Menguji di komputer sendiri

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Sumber isi

Angka dan judul proyek diambil dari dokumen Anda: skripsi dan PPT sidang (ConvNeXt V2 Tiny vs EfficientViT-B0),
Penulisan Ilmiah dan PPT sidang PI (SakuQ), serta presentasi BLIP.
Angka BLIP (AUC-ROC, recall, precision, accuracy) berasal dari keterangan Anda sendiri.
Pengalaman, pendidikan, sertifikasi, dan keahlian mengikuti CV ATS Anda.
