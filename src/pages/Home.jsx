import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { artProducts, wearProducts, getFeaturedProducts } from "../data/products";
import "./Home.css";

const featuredArt = artProducts.filter((p) => p.featured).slice(0, 3);
const featuredWears = wearProducts.filter((p) => p.featured).slice(0, 3);

export default function Home() {
  return (
    <main className="home">

      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__noise" />
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__grid-lines" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-dot" />
              African Artistry — Uncompromised
            </p>
            <h1 className="hero__title display">
              <span>House</span>
              <span className="hero__title-em"> of </span>
              <span>Joy</span>
            </h1>
            <p className="hero__subtitle serif">
              Original drawings, traditional wears, and the spirit of a continent — available to the world.
            </p>
            <div className="hero__ctas">
              <Link to="/shop?category=art" className="btn btn-gold">
                Explore Art <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn btn-outline">
                Full Collection
              </Link>
            </div>
          </div>
          <div className="hero__mosaic">
            <div className="hero__mosaic-card hero__mosaic-card--1">
              <img src="https://placehold.co/400x520/0d0d1a/c9a84c?text=Art+01" alt="Featured art" />
            </div>
            <div className="hero__mosaic-card hero__mosaic-card--2">
              <img src="https://placehold.co/280x360/111120/d4af37?text=Art+02" alt="Featured art" />
            </div>
            <div className="hero__mosaic-card hero__mosaic-card--3">
              <img src="https://placehold.co/220x280/0a0a0f/c9a84c?text=Wear" alt="Featured wear" />
            </div>
          </div>
        </div>
        <div className="hero__marquee-wrap">
          <div className="hero__marquee">
            {["Original Art", "Hand-Drawn", "African Heritage", "House of Joy", "Limited Editions", "Traditional Wears", "Crafted with Soul", ""].concat(
              ["Original Art", "Hand-Drawn", "African Heritage", "House of Joy", "Limited Editions", "Traditional Wears", "Crafted with Soul", ""]
            ).map((t, i) => (
              <span key={i}>{t} <span className="marquee-dot">✦</span> </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED ART ─────────────────────────────── */}
      <section className="section featured-art">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">✦ Centre Stage</p>
              <h2 className="section-title">Featured <em>Drawings</em></h2>
              <div className="gold-divider" />
              <p className="section-desc">
                Every piece is original or strictly limited — once it's gone, it's gone.
              </p>
            </div>
            <Link to="/shop?category=art" className="btn btn-outline section-header__cta">
              View All Art <ArrowRight size={15} />
            </Link>
          </div>
          <div className="product-grid">
            {featuredArt.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ─── CRAFT BANNER ─────────────────────────────── */}
      <section className="craft-banner">
        <div className="craft-banner__bg" />
        <div className="container craft-banner__inner">
          <Sparkles size={32} color="var(--gold)" strokeWidth={1} />
          <div>
            <h2 className="craft-banner__title serif">
              Art drawn from the roots of a continent.
            </h2>
            <p className="craft-banner__sub">
              Every stroke carries history. Every garment carries identity.
            </p>
          </div>
          <Link to="/about" className="btn btn-outline">Our Story</Link>
        </div>
      </section>

      {/* ─── AFRICAN WEARS ────────────────────────────── */}
      <section className="section featured-wears">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">✦ Wear Your Heritage</p>
              <h2 className="section-title">African <em>Wears</em></h2>
              <div className="gold-divider" />
              <p className="section-desc">
                Handcrafted garments rooted in tradition — Kente, Ankara, Adire, and more.
              </p>
            </div>
            <Link to="/shop?category=wears" className="btn btn-outline section-header__cta">
              View All Wears <ArrowRight size={15} />
            </Link>
          </div>
          <div className="product-grid">
            {featuredWears.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ─── COMMISSION BANNER ────────────────────────── */}
      <section className="section commission-section">
        <div className="container">
          <div className="commission-card">
            <div className="commission-card__bg" />
            <div className="commission-card__content">
              <p className="section-label">✦ Custom Work</p>
              <h2 className="section-title" style={{ marginBottom: "1rem" }}>
                Commission a <em>Piece</em>
              </h2>
              <p style={{ color: "var(--gray-4)", maxWidth: "480px", marginBottom: "2rem" }}>
                Want something made just for you? We work with collectors and individuals to create custom art and garments — tell us your vision.
              </p>
              <a href="mailto:hello@houseofjoy.art" className="btn btn-gold">
                Start a Commission <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
