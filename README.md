This is a [Next.js](https://nextjs.org) project matching the architecture and tech stack of Livion Coffee (`Next.js 16`, `React 19`, `Tailwind CSS v4`, `GSAP`, `lucide-react`, and `TypeScript`).

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Structure

- `src/app/` — Next.js App Router entry (`layout.tsx`, `page.tsx`, `globals.css`)
- `src/landing/` — Modular landing page scaffold (`index.tsx`, `styles.css`, `content/`, `components/`, `ui/`, `gsap/`, `lib/`, `assets/`)
- `public/assets/` — Static public media assets

## Pratinjau King Carwash

Konten dan tautan bisnis ada di `src/landing/content/site.ts`. Gambar WebP di `public/assets/` merupakan ilustrasi AI sementara. Ganti dengan dokumentasi berizin dan perbarui teks alternatif sebelum publikasi. Wordmark konsep ada di `src/landing/components/navigation.tsx`. Konfirmasikan jadwal mingguan dan tarif resmi dengan pemilik.

## Uji tampilan

Jalankan `npm run build`, lalu `npm start`. Dari terminal lain, jalankan `npm run test:browser`. Untuk port lain gunakan `npm run test:browser -- http://127.0.0.1:3498`. Tes memakai Playwright Core dan Chrome lokal. Atur `CHROME_BIN` jika lokasi Chrome berbeda dari `/usr/bin/google-chrome-stable`.
