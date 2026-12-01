"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCT_SERIES } from "@/data/products";

export default function ProductMegaMenu() {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [shortcutHovered, setShortcutHovered] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 140);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      clearCloseTimer();
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const filteredSeries = PRODUCT_SERIES.filter(
    (series) => series.category === activeCategory
  );

  return (
    <div
      ref={wrapperRef}
      className="mega-menu-wrap"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href="/produk/"
        className={`mega-menu-trigger${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(false)}
      >
        <span>Produk</span>
        <ChevronDown size={14} className="mega-menu-chevron" />
      </Link>

      {open && (
        <div
          className="mega-menu-panel"
          role="region"
          aria-label="Menu Kategori dan Sub Produk TOSTEM"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mega-menu-inner">
            <div className="mega-menu-cats">
              <p className="eyebrow">KATEGORI PRODUK</p>
              <div className="mega-menu-cat-list" role="tablist">
                {PRODUCT_CATEGORIES.map((category, idx) => {
                  const count = PRODUCT_SERIES.filter(
                    (s) => s.category === idx
                  ).length;
                  const isActive = !shortcutHovered && activeCategory === idx;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`mega-menu-cat-btn${isActive ? " is-active" : ""}`}
                      onMouseEnter={() => {
                        setShortcutHovered(false);
                        setActiveCategory(idx);
                      }}
                      onClick={() => {
                        setShortcutHovered(false);
                        setActiveCategory(idx);
                      }}
                    >
                      <span>{category}</span>
                      <span className="mega-menu-cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="mega-menu-shortcuts"
                onMouseEnter={() => setShortcutHovered(true)}
                onMouseLeave={() => setShortcutHovered(false)}
              >
                <Link
                  href="/produk/"
                  className="mega-menu-shortcut"
                  onClick={() => setOpen(false)}
                >
                  <span>Lihat semua produk</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/perbandingan-jendela-kedap-suara/"
                  className="mega-menu-shortcut"
                  onClick={() => setOpen(false)}
                >
                  <span>Perbandingan jendela kedap suara</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="mega-menu-products">
              <div className="mega-menu-products-head">
                <p className="eyebrow">
                  SUB PRODUK · {PRODUCT_CATEGORIES[activeCategory].toUpperCase()}
                </p>
                <span>Pilih seri untuk melihat spesifikasi &amp; detail</span>
              </div>
              <div className="mega-menu-grid">
                {filteredSeries.map((series) => {
                  const href = series.landingHref.endsWith("/")
                    ? series.landingHref
                    : `${series.landingHref}/`;
                  return (
                    <Link
                      key={series.slug}
                      href={href}
                      className="mega-menu-card"
                      onClick={() => setOpen(false)}
                    >
                      <div className="mega-menu-thumb">
                        <Image
                          src={`/images/${series.image}`}
                          alt={`TOSTEM ${series.name}`}
                          width={240}
                          height={150}
                          sizes="220px"
                        />
                      </div>
                      <div className="mega-menu-card-body">
                        <strong>{series.name}</strong>
                        <span>{series.tag}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
