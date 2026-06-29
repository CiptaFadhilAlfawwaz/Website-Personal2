## 1. Desain Arsitektur
Arsitektur Statis (Static Site Generation - SSG) dengan pendekatan Security First, tidak membutuhkan backend database untuk pengoperasian reguler.

```mermaid
graph TD
    A["Frontend (Next.js 15)"] --> B["Komponen UI (Shadcn/Tailwind)"]
    A --> C["Animasi (Framer Motion)"]
    A --> D["Keamanan (Security Headers & Proteksi)"]
    A --> E["Static Export (Vercel)"]
```

## 2. Deskripsi Teknologi
- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **Animasi**: Framer Motion
- **Ikon**: Lucide React, React Icons
- **Keamanan**: Security Headers di `next.config.ts`, Sanitasi Input
- **Performa**: Static Site Generation (SSG), Optimasi Gambar (WebP/AVIF via `next/image`), Code Splitting
- **Deployment**: Vercel

## 3. Definisi Rute
| Rute | Tujuan |
|------|--------|
| / | Halaman utama portfolio (Single Page Application feel) |

## 4. Keamanan & Konfigurasi
- **Security Headers**: Content-Security-Policy (CSP), X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Strict-Transport-Security (HSTS), Cross-Origin-Resource-Policy, dll.
- **Proteksi Frontend**: Pencegahan XSS, Clickjacking, MIME Sniffing, Bot scraping dasar.
- **Environment**: Environment variables untuk mencegah penempatan API/Secret key di source code.
- **Performa & SEO**: Lighthouse score 95+, robots.txt, sitemap.xml, Open Graph, Twitter Card, Schema.org.

## 5. Struktur Direktori (Clean Architecture & Atomic Design)
- `src/components/ui/` (Komponen Shadcn dasar)
- `src/components/atoms/` (Komponen terkecil seperti Typography, Icon)
- `src/components/molecules/` (Komponen gabungan seperti Card, SkillBar)
- `src/components/organisms/` (Bagian halaman seperti Hero, About, Experience)
- `src/components/templates/` (Layout struktur halaman)
- `src/app/` (Next.js App Router pages)
- `src/lib/` (Utility functions, konfigurasi keamanan)
- `src/data/` (Data konten statis dari CV)