# Laporan Audit & Rencana Aksi: Website, Google Analytics 4, Google Ads & GTM

**Target Website:** `https://tostemlitech.com/` (TOSTEM Studio Alam Sutera — PT Litech Alglassindo)  
**Goal Utama Iklan:** Leads WhatsApp (`wa_click` / `+62 857-5719-2511`)  
**Periode Data Baseline:**  
- **GA4:** 2 – 29 November 2026 (Laporan #1 s/d #5)  
- **Google Ads:** 20 – 30 November 2026 (`CR|Leads-Search|NOV2026`)  

---

## 1. Ringkasan Data Baseline (Fakta Lapangan)

### A. Performa Google Ads (`20 – 30 Nov 2026`)
- **Impressions:** `151`
- **Clicks:** `17` (**CTR:** `11,26%`)
- **Total Cost:** `Rp 82.609` (**Avg. CPC:** `Rp 4.859`)
- **Conversions (`wa_click`):** `3,00` (**Conv. Rate:** `17,65%` · **Cost / Conv.:** `Rp 27.536`)
- **Distribusi Landing Page (Google Ads):**
  - `https://www.tostemlitech.com/` → **16 klik** (`151 Impr.`, `CTR 10,60%`, `Cost Rp 76.722`)
  - `https://tostemlitech.com/produk/` → **1 klik** (`72 Impr.`, `Cost Rp 5.887`)
  - `/produk/grants/` (`39 Impr.`), `/pintu-utama-giesta/` (`42 Impr.`), `/jendela-kedap-suara/` (`10 Impr.`), `/rencanakan-kunjungan/` (`8 Impr.`) → **0 klik**
- **Search Terms Terbaik:**
  - `tostem` (Phrase match) → `3 klik`, `1 konversi` (`Rp 10.571 / conv.`)
  - `tostem studio` (Exact match) → `3 klik`, `1 konversi` (`Rp 13.068 / conv.`)
  - `tostem alam sutera` & `tostem studio alam sutera` → `3 klik` (`CTR 20% – 33,33%`)

### B. Performa GA4 (`2 – 29 Nov 2026`)
- **Total Traffic:** `97` Sessions (`76` Active Users), `13s` Avg. engagement time, `12–13` `wa_click` (`9,28%` Session key event rate).
- **Pemisahan Sumber Traffic (GA4 #3):**
  - **`google / cpc` (`CR|Leads-Search|NOV2026`):** `11` Sessions, **Engagement rate `54,55%`**, Avg. time **`24s`**, `2` `wa_click` (**`18,18%`**).
  - **`google / cpc` (`(not set)`):** `18` Sessions, **Engagement rate `5,56%`**, Avg. time **`0s`**, `2` `wa_click` (`5,56%`).
  - **`(direct) / (none)`:** `53` Sessions (`54,64%` total traffic), Engagement `20,75%`, Avg. time `10s`, `6` `wa_click` (mayoritas kunjungan internal/testing).
  - **`google / organic`:** `6` Sessions, Engagement `66,67%`, Avg. time `34s`, `0` `wa_click`.
- **Kedalaman Scroll & Device (GA4 #1 & #4):**
  - Di Beranda (`/`): Desktop (`39` users) hanya **10,3%** yang scroll sampai 90%, tapi **10,3%** tetap klik WA. Mobile (`30` users) hanya **16,7%** yang scroll sampai 90% (Avg. engagement time `11s`), tapi **10,0%** tetap klik WA.
- **Halaman Produk (GA4 #4 & #5):**
  - `/produk/grants/`: `15` `page_view` (`4` users) → `2` `wa_click`
  - `/produk/`: `10` `page_view` (`6` users) → `0` `wa_click`
  - `/pintu-utama-giesta/`: `2` `page_view` → `0` `wa_click`
  - `/jendela-kedap-suara/`: `1` `page_view` → `0` `wa_click`

---

## 2. Temuan Audit Konkret

1. **Final URL Iklan Memakai `www.` (Red Flag Utama di Google Ads)**
   - **94% klik iklan (`16` dari `17`)** mengarah ke `https://www.tostemlitech.com/`, sedangkan website dan canonical memakai `https://tostemlitech.com/` (non-`www`).
   - Redirect `www` → `non-www` menambah waktu loading di HP dan berkontribusi pada munculnya `18` sesi `google / cpc (not set)` dengan `0s` engagement di GA4.
2. **Mismatch `canonical` & `openGraph.url` vs `trailingSlash: true`**
   - `next.config.ts` mengaktifkan `trailingSlash: true` dan `sitemap.ts` menghasilkan URL berakhiran `/`, tetapi 13 halaman di `src/app/` sebelumnya menulis `canonical` dan `openGraph.url` tanpa `/` di akhir.
3. **Schema `Product` JSON-LD pada Halaman Perbandingan**
   - `/jendela-kedap-suara/` sebelumnya ikut mengeluarkan schema `@type: "Product"` tunggal dari `ProductLandingShell`, padahal halaman tersebut membandingkan 3 seri (`ATIS`, `VIEW Plus`, `WE 70`) dan tidak memiliki `offers`/`review`/`aggregateRating`.
4. **Mayoritas Pengunjung Tidak Scroll Sampai Bawah (83–90%)**
   - Keputusan klik WA terjadi di **layar awal (Hero / Header)** atau lewat **tombol WA melayang (`FloatingWhatsApp`)**.
5. **Halaman `/produk/` Punya Views (`10`) tapi `0 wa_click`**
   - Pengunjung katalog belum langsung melihat ajakan konsultasi WA di bagian atas sebelum scroll ke 8 seri produk.
6. **Label CTA & Fallback Form**
   - Label CTA utama di Hero & Header sebelumnya bertuliskan *"Rencanakan kunjungan"* (terkesan harus datang fisik ke showroom, kurang eksplisit untuk konsultasi WA cepat).
   - Tab form *"Minta Estimasi / Katalog"* sebelumnya belum otomatis membuka WhatsApp jika `NEXT_PUBLIC_LEAD_WEBHOOK_URL` kosong.
7. **Tracking Parameter di GTM & GA4 Belum Aktif Penuh**
   - Website sudah mengirim `cta_location`, `product_series`, `phone_click`, dan `lead_form_submit` ke `dataLayer`, namun di GA4 belum ada Custom Dimension (`Custom 0`) untuk `cta_location` dan `product_series`.
   - Akses akun saat audit pada GTM berstatus `Read-only mode` (dan yang terbuka di UI GA4 Tag Settings adalah `GTM-T384Z39X`, sedangkan container aktif di website adalah `GTM-PXJ373Z3`).
8. **Traffic Internal Belum Difilter di GA4**
   - Sekitar ~55% traffic periode baseline berasal dari `(direct)`, `tagassistant.google.com`, dan `hpanel.hostinger.com`.

---

## 3. Yang Sudah Dikerjakan (Di Kode Website Lokal)

Seluruh poin berikut sudah diimplementasikan dan lulus verifikasi **`npx tsc --noEmit && npm run lint && npm run build`** (`exit code 0`, 18/18 static pages):

1. **Revisi CTA Utama ke WhatsApp**
   - Mengubah label Hero Beranda (`src/app/page.tsx`) menjadi **"Konsultasi via WhatsApp"** dan Header / Mobile Menu seluruh halaman (`StudioInteractive.tsx`, `ProductLandingShell.tsx`, `produk/page.tsx`, `rencanakan-kunjungan/page.tsx`) menjadi **"Konsultasi WhatsApp"**.
   - Menambahkan tombol WhatsApp langsung di setiap kartu seri pada `/jendela-kedap-suara/` (`src/app/jendela-kedap-suara/page.tsx`).
2. **Optimasi UI/UX Berbasis Data #1–#5**
   - Menambahkan *trust micro-copy* di bawah CTA Hero Beranda (`Gratis konsultasi ukuran & estimasi · Garansi resmi 5 tahun · Area Jabodetabek`) untuk menangkap keputusan cepat di Mobile (`11s`).
   - Menambahkan banner CTA WhatsApp cepat (`.produk-quick-cta`) di bagian atas `/produk/` (`src/app/produk/page.tsx`).
   - Menyederhanakan pesan pre-filled WA di Hero & `Consultation` (`StudioInteractive.tsx`) agar lebih natural dan langsung mengarah ke konsultasi/estimasi.
   - Menyatukan seluruh link **"Produk"** di Header dan Footer mengarah langsung ke `/produk/`.
3. **Fallback Form & Dokumentasi Webhook**
   - Menambahkan fallback otomatis ke WhatsApp pada submit form tab *"Minta Estimasi / Katalog"* jika `NEXT_PUBLIC_LEAD_WEBHOOK_URL` tidak diisi (`StudioInteractive.tsx`).
   - Menambahkan file `.env.example` untuk dokumentasi `NEXT_PUBLIC_LEAD_WEBHOOK_URL`.
4. **Perbaikan Teknis SEO & Struktur Data**
   - Menyamakan `alternates.canonical` dan `openGraph.url` berakhiran `/` di seluruh 13 halaman (`src/app/...`).
   - Menambahkan opsi `includeProductSchema={false}` pada `/jendela-kedap-suara/` di `ProductLandingShell.tsx`.
5. **Kelengkapan Kanal Kontak Lain**
   - Menambahkan komponen `PhoneLink.tsx` (`tel:+6285757192511` dengan tracking `phone_click`) di section `#kunjungi` dan footer seluruh halaman.
   - Memastikan `FloatingWhatsApp.tsx` dan `SmoothScroll.tsx` aktif global di `layout.tsx`.

---

## 4. Yang Belum & Harus Dikerjakan (Pembagian Tugas Tim)

### A. PIC Website / Developer (Segera)
- [ ] **Commit & Push** seluruh perubahan terbaru di lokal ke repository GitHub (`main`) dan pastikan hosting/live sudah ter-deploy versi terbaru.
- [ ] *(Opsional)* Jika ingin data form tab ke-2 masuk ke Google Sheets / CRM / email selain ke WhatsApp, isi environment variable `NEXT_PUBLIC_LEAD_WEBHOOK_URL` di platform hosting.

### B. PIC Google Ads (`Account ID: 538-256-4498`) — *Prioritas Tinggi*
- [ ] **Ubah Final URL Iklan & Sitelink dari `www.` → `non-www`**:
  - Ganti `https://www.tostemlitech.com/` menjadi **`https://tostemlitech.com/`** pada Ad Group `Brand & Dealer TOSTEM` serta seluruh Sitelink Assets.
  - Pastikan semua Final URL Ad Group lain menggunakan non-`www` dan berakhiran `/` (`/produk/`, `/produk/grants/`, `/jendela-kedap-suara/`, `/pintu-utama-giesta/`, `/rencanakan-kunjungan/`).
- [ ] **Cek Auto-Tagging & UTM Cadangan**:
  - Pastikan **Account settings → Auto-tagging** aktif (`Yes`).
  - Disarankan pasang Tracking Template di level Account: `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` untuk mencegah sesi tercatat sebagai `(not set)`.
- [ ] **Uji Ad Group Produk & Solusi**: Mulai alokasikan tayangan/klik ke `/produk/grants/` dan `/jendela-kedap-suara/` (saat ini masih 0 klik).
- [ ] **Negative Keywords Rutin**: Pantau *Search terms* setiap minggu dan blokir kata kunci di luar Jabodetabek atau di luar target pembeli.

### C. PIC Google Tag Manager (`GTM-PXJ373Z3`) & GA4
- [ ] **Di GTM (`GTM-PXJ373Z3`)**:
  - Buat 2 Data Layer Variables: `cta_location` dan `product_series`.
  - Teruskan kedua parameter tersebut di Tag GA4 Event `wa_click` (pakai Trigger Custom Event `whatsapp_click`).
  - Tambahkan Tag GA4 Event untuk Custom Event `phone_click` dan `lead_form_submit`.
  - Pastikan Google Ads Conversion Tracking tag terhubung ke `whatsapp_click` dan `Conversion Linker` aktif di `All Pages`.
- [ ] **Di GA4**:
  - Daftarkan Custom Dimensions (`Scope: Event`): `CTA Location` (`cta_location`) dan `Product Series` (`product_series`).
  - Aktifkan **Define internal traffic** (IP kantor/tim) lalu ubah status **Data filters → Internal Traffic** menjadi `Active`.
- [ ] **Google Search Console**: Verifikasi domain `https://tostemlitech.com/` dan submit `https://tostemlitech.com/sitemap.xml`.

### D. PIC Admin WhatsApp (`+62 857-5719-2511`)
- [ ] Catat jumlah chat masuk yang memiliki kode referensi **`[Ref: AS-XXXX]`** selama 7–14 hari setelah revisi website & Final URL Google Ads berjalan, lalu bandingkan dengan angka `wa_click` di GA4/Google Ads untuk evaluasi putaran ke-2.
