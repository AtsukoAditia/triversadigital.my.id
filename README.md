# Triversa Digital

Website resmi **Triversa Digital** — agency digital remote yang menyediakan jasa pembuatan website, aplikasi mobile, aplikasi desktop, sistem internal perusahaan, rebuild aplikasi, maintenance/integrasi API, dan jasa SEO untuk bisnis di seluruh Indonesia.

**Live Website:** https://triversadigital.my.id/

---

## Layanan & Halaman

- `/` — Landing page utama (hero, layanan, proses kerja, skema kerja, form brief WhatsApp, FAQ)
- `/jasa-website/` — Pembuatan website bisnis, landing page, dan company profile
- `/jasa-aplikasi-mobile/` — Pembuatan aplikasi Android & iOS
- `/jasa-aplikasi-desktop/` — Pembuatan aplikasi desktop custom
- `/jasa-sistem-internal/` — Sistem internal, dashboard operasional, dan CRM/ERP ringan
- `/jasa-seo/` — Optimasi SEO teknikal & konten
- `/rebuild-website-aplikasi/` — Redesign & migrasi website/aplikasi lama
- `/maintenance-integrasi-api/` — Pemeliharaan sistem & integrasi API pihak ketiga

## Struktur Direktori

```text
triversadigital.my.id/
├── assets/
│   ├── styles.css    # Design system Obsidian Cyber-Agency
│   └── site.js       # Interaksi navbar, scroll progress, dan form brief
├── jasa-website/
├── jasa-aplikasi-mobile/
├── jasa-aplikasi-desktop/
├── jasa-sistem-internal/
├── jasa-seo/
├── rebuild-website-aplikasi/
├── maintenance-integrasi-api/
├── index.html
├── llms.txt
├── og-image.jpg
├── robots.txt
└── sitemap.xml
```

## Progress Saat Ini (Desember 2026)

- [x] Seluruh halaman layanan static HTML, SEO meta, Open Graph, `sitemap.xml`, `robots.txt`, dan `llms.txt`
- [x] **Redesign UI — Obsidian Cyber-Agency**
  - Polaritas dark mode obsidian (`#090B0D`) dengan surface elevated `#111418` / `#14181E`
  - Aksen utama **Electric Lime (`#C8F135`)** dengan teks kontras tinggi `#090B0D`
  - Hero dengan architectural grid tipis & radial glow, frosted dark navbar, kartu layanan interaktif, dan tombol floating WhatsApp
  - Tipografi **Space Grotesk** + **IBM Plex Mono**
  - Cache-bust asset (`styles.css?v=2`), update `theme-color`, dan favicon
- [x] Live di `https://triversadigital.my.id/` (Nginx static hosting)

## Pengembangan Lokal

Karena site ini berbasis static HTML/CSS/JS tanpa build step, cukup jalankan static server dari root project:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.
