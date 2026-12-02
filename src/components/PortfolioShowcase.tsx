"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  MessageCircle,
  X,
} from "lucide-react";
import {
  ALL_PORTFOLIO_PHOTOS,
  ALL_PORTFOLIO_VIDEOS,
  PORTFOLIO_FILTER_TABS,
} from "@/data/portfolio";
import { WHATSAPP_NUMBER } from "@/data/products";
import { pushDataLayerEvent, useRefCode } from "@/lib/tracking";

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const refCode = useRefCode();

  const filteredPhotos =
    activeTab === "all"
      ? ALL_PORTFOLIO_PHOTOS
      : ALL_PORTFOLIO_PHOTOS.filter((photo) => photo.category === activeTab);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, filteredPhotos.length]);

  const baseMessage =
    "Halo TOSTEM Studio Alam Sutera, saya melihat portfolio proyek TOSTEM dan ingin konsultasi kebutuhan jendela/pintu aluminium untuk proyek kami.";
  const whatsappMessage = refCode
    ? `${baseMessage} [Ref: ${refCode}]`
    : baseMessage;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  const activeLightboxPhoto =
    lightboxIdx !== null ? filteredPhotos[lightboxIdx] : null;

  return (
    <div className="portfolio-showcase">
      <div className="section-head">
        <div>
          <p className="eyebrow">PORTFOLIO PROYEK NYATA</p>
          <h2>
            Terpasang nyata di
            <br />
            <span className="muted">hunian klien kami.</span>
          </h2>
        </div>
        <div className="portfolio-head-right">
          <p className="section-description">
            Dokumentasi proyek selesai dan progres instalasi lapangan di
            Jakarta, Semarang, serta berbagai hunian modern.
          </p>
          <a
            className="button wa-btn-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              pushDataLayerEvent("whatsapp_click", {
                cta_location: "portfolio_unified",
                product_series: "Portfolio Proyek Nyata",
                conversion_tier: "secondary",
              })
            }
          >
            <MessageCircle size={17} strokeWidth={1.6} />
            <span>Konsultasi Proyek Serupa</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div
        className="portfolio-tabs"
        role="tablist"
        aria-label="Filter area portfolio proyek TOSTEM"
      >
        {PORTFOLIO_FILTER_TABS.map((tab) => {
          const count =
            tab.id === "all"
              ? ALL_PORTFOLIO_PHOTOS.length
              : ALL_PORTFOLIO_PHOTOS.filter((p) => p.category === tab.id)
                  .length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setLightboxIdx(null);
              }}
            >
              <span>{tab.label}</span>
              <small>{count}</small>
            </button>
          );
        })}
      </div>

      <div className="portfolio-photo-grid">
        {filteredPhotos.map((photo, index) => (
          <article key={photo.id} className="portfolio-photo-card">
            <button
              type="button"
              className="portfolio-photo-trigger"
              onClick={() => setLightboxIdx(index)}
              aria-label={`Perbesar foto ${photo.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.image}
                alt={photo.alt}
                width={800}
                height={535}
                loading="lazy"
                decoding="async"
              />
              <span
                className={`portfolio-status-pill${
                  photo.status === "Proyek Selesai" ? " is-done" : ""
                }`}
              >
                {photo.status}
              </span>
              <span className="portfolio-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </button>
            <div className="portfolio-photo-meta">
              <p className="portfolio-photo-location">
                {photo.location} · {photo.typology}
              </p>
              <h4>{photo.title}</h4>
              <p>{photo.caption}</p>
              <div className="portfolio-photo-spec">{photo.specHighlight}</div>
            </div>
          </article>
        ))}
      </div>

      {ALL_PORTFOLIO_VIDEOS.length > 0 && (
        <div className="portfolio-videos-block">
          <div className="portfolio-videos-head">
            <div>
              <p className="eyebrow">
                <Film
                  size={13}
                  style={{ verticalAlign: "-2px", marginRight: 6 }}
                />
                VIDEO TOUR PROYEK
              </p>
              <h3>Video Dokumentasi Kelapa Gading House</h3>
            </div>
          </div>

          <div className="portfolio-video-grid">
            {ALL_PORTFOLIO_VIDEOS.map((video) => (
              <figure key={video.id} className="portfolio-video-card">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster={video.poster}
                >
                  <source src={video.src} type="video/mp4" />
                  Browser Anda tidak mendukung pemutar video HTML5.
                </video>
                <figcaption>
                  <strong>{video.title}</strong>
                  <span>{video.subtitle}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {activeLightboxPhoto &&
        lightboxIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="portfolio-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxPhoto.title}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="portfolio-lightbox-inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="portfolio-lightbox-close"
                onClick={() => setLightboxIdx(null)}
                aria-label="Tutup pratinjau"
              >
                <X size={20} />
              </button>
              <div className="portfolio-lightbox-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeLightboxPhoto.image}
                  alt={activeLightboxPhoto.alt}
                />
              </div>
              <div className="portfolio-lightbox-bar">
                <div>
                  <p className="portfolio-photo-location" style={{ color: "rgba(255,255,255,0.68)", marginBottom: 4 }}>
                    {activeLightboxPhoto.location} · {activeLightboxPhoto.typology} · {activeLightboxPhoto.status}
                  </p>
                  <strong>{activeLightboxPhoto.title}</strong>
                  <p>{activeLightboxPhoto.caption}</p>
                </div>
                <div className="portfolio-lightbox-nav">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span>
                    {lightboxIdx + 1} / {filteredPhotos.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % filteredPhotos.length)
                    }
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
