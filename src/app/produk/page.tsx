import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import ProductExplorer from "@/components/ProductExplorer";
import PhoneLink from "@/components/PhoneLink";
import ProductMegaMenu from "@/components/ProductMegaMenu";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STUDIO_IDENTITY } from "@/data/studio-info";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Produk TOSTEM | Katalog Pintu & Jendela Aluminium",
  description:
    "Eksplorasi seluruh seri jendela dan pintu aluminium TOSTEM: GRANTS, ATIS, WE 70, VIEW Plus, WE PLUS, WE 40, IN16, dan GIESTA di Studio Alam Sutera.",
  alternates: {
    canonical: "https://tostemlitech.com/produk/",
  },
  openGraph: {
    title: "Produk TOSTEM | Katalog Pintu & Jendela Aluminium",
    description:
      "Kenali detail setiap seri dan warna jendela serta pintu aluminium TOSTEM Indonesia di Studio Alam Sutera.",
    url: "https://tostemlitech.com/produk/",
    images: [{ url: "/images/KV_Grants-02.webp", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Produk TOSTEM | Katalog Pintu & Jendela Aluminium",
    description:
      "Eksplorasi seluruh seri jendela dan pintu aluminium TOSTEM di Studio Alam Sutera.",
    images: [{ url: "/images/KV_Grants-02.webp", width: 1200, height: 800 }],
  },
};

export default function ProdukPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Produk TOSTEM", path: "/produk" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header className="site-header">
        <div className="container header-inner">
          <Link
            className="brand"
            href="/"
            aria-label="TOSTEM Studio Alam Sutera, beranda"
          >
            <Image
              src="/images/tostem-logo-b.svg"
              alt="TOSTEM"
              width={194}
              height={34}
            />
          </Link>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            <Link href="/#studio">Studio</Link>
            <ProductMegaMenu />
            <Link href="/#portfolio">Portfolio</Link>
            <Link href="/#pengalaman">Pengalaman</Link>
            <Link href="/#kunjungi">Lokasi</Link>
          </nav>
          <WhatsAppLink
            className="header-cta wa-btn-primary"
            ctaLocation="produk_header_cta"
            message="Halo TOSTEM Studio Alam Sutera, saya sedang melihat katalog produk TOSTEM dan ingin konsultasi lebih lanjut. Terima kasih."
          >
            <MessageCircle size={16} strokeWidth={1.6} />
            Konsultasi WhatsApp <ArrowUpRight size={16} />
          </WhatsAppLink>
        </div>
      </header>

      <main id="utama">
        <section id="produk" className="section products-section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">PILIHAN UNTUK SETIAP RUANG</p>
                <h1>Buka lebih banyak kemungkinan.</h1>
              </div>
              <p className="section-description">
                Kenali detailnya. Temukan seri dan warna yang sesuai dengan
                ruang Anda.
              </p>
            </div>
            <div className="produk-quick-cta">
              <div>
                <p className="eyebrow">KONSULTASI CEPAT VIA WHATSAPP</p>
                <p className="produk-quick-cta-copy">
                  Bingung memilih seri yang pas? Kirim gambaran ukuran atau
                  denah untuk rekomendasi seri &amp; estimasi langsung dari tim
                  studio.
                </p>
                <Link
                  href="/perbandingan-jendela-kedap-suara/"
                  className="text-link"
                  style={{ marginTop: "10px", display: "inline-flex" }}
                >
                  <span>
                    Bandingkan seri jendela kedap suara (ATIS · VIEW Plus · WE 70)
                  </span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <WhatsAppLink
                className="button wa-btn-primary"
                ctaLocation="produk_top_cta"
                message="Halo TOSTEM Studio Alam Sutera, saya sedang melihat katalog produk dan ingin dibantu pilih seri yang sesuai untuk proyek saya."
              >
                <MessageCircle size={16} strokeWidth={1.6} />
                Konsultasi Pilihan Seri <ArrowUpRight size={16} />
              </WhatsAppLink>
            </div>
            <ProductExplorer />
          </div>
        </section>

        <section className="closing">
          <div className="container">
            <p className="eyebrow">SEBUAH AWAL UNTUK RUANG YANG LEBIH BAIK</p>
            <h2>
              Temukan kemungkinan
              <br />
              untuk rumah Anda.
            </h2>
            <WhatsAppLink
              className="button wa-btn-primary"
              ctaLocation="produk_closing_cta"
              message="Halo TOSTEM Studio Alam Sutera, saya ingin konsultasi pilihan seri & warna pintu/jendela TOSTEM untuk rumah kami."
            >
              <MessageCircle size={18} strokeWidth={1.6} />
              Konsultasi via WhatsApp <ArrowUpRight size={18} />
            </WhatsAppLink>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-top">
          <Link href="/" aria-label="TOSTEM, kembali ke beranda">
            <Image
              src="/images/tostem-logo-b.svg"
              alt="TOSTEM"
              width={194}
              height={34}
            />
          </Link>
          <p>
            Studio Alam Sutera
            <br />
            <span>Pintu &amp; jendela untuk kehidupan Anda.</span>
          </p>
          <nav aria-label="Navigasi footer">
            <Link href="/#studio">Studio</Link>
            <Link href="/produk/">Produk</Link>
            <Link href="/#kunjungi">Lokasi</Link>
            <Link href="/#faq">FAQ</Link>
          </nav>
          <Link className="text-link" href="/produk/">
            Jelajahi produk <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="container footer-trust">
          <span>{STUDIO_IDENTITY.dealerBadge}</span>
          <span>{STUDIO_IDENTITY.warranty}</span>
          <span>Jam buka: {STUDIO_IDENTITY.hours}</span>
          <span>
            Telepon:{" "}
            <PhoneLink ctaLocation="footer_phone">
              {STUDIO_IDENTITY.phoneDisplay}
            </PhoneLink>
          </span>
          <span>
            WhatsApp:{" "}
            <WhatsAppLink ctaLocation="footer_whatsapp">
              {STUDIO_IDENTITY.phoneDisplay}
            </WhatsAppLink>
          </span>
        </div>
        <div className="container footer-bottom">
          <span>© TOSTEM Studio Alam Sutera · PT Litech Alglassindo Jaya</span>
          <Link href="/perbandingan-jendela-kedap-suara/">
            Perbandingan Jendela Kedap Suara
          </Link>
          <Link href={STUDIO_IDENTITY.privacyPath}>Kebijakan Privasi</Link>
          <a href="#utama">Kembali ke atas ↑</a>
        </div>
      </footer>
    </>
  );
}
