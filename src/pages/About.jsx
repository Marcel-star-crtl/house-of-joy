import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./About.css";

const values = [
  {
    icon: "✦",
    title: "Rooted in Heritage",
    desc: "Every piece we curate or create draws directly from the rich visual traditions of the African continent — from Benin bronze to Kente weaving.",
  },
  {
    icon: "◆",
    title: "Original & Limited",
    desc: "We never mass-produce. Our art drawings are original works or strictly limited editions. Our garments are handcrafted in small batches.",
  },
  {
    icon: "●",
    title: "Artist-First",
    desc: "Artists and craftspeople receive fair, transparent compensation. When you buy from House of Joy, you invest directly in a creator's livelihood.",
  },
  {
    icon: "▲",
    title: "Global Reach",
    desc: "Born in Africa, made for the world. We ship to over 60 countries, carefully packaging each work to arrive safely wherever you are.",
  },
];

const team = [
  { name: "Adaeze Okonkwo", role: "Founder & Creative Director", img: "https://placehold.co/300x380/0d0d1a/c9a84c?text=AO" },
  { name: "Kofi Mensah", role: "Lead Artist & Curator", img: "https://placehold.co/300x380/111120/d4af37?text=KM" },
  { name: "Fatou Diallo", role: "Head of Textiles", img: "https://placehold.co/300x380/0a0a0f/c9a84c?text=FD" },
];

export default function About() {
  return (
    <main className="about-page" style={{ paddingTop: "var(--nav-h)" }}>

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="container about-hero__inner">
          <div className="about-hero__content">
            <p className="section-label">✦ Our Story</p>
            <h1 className="about-hero__title">
              Art is not a luxury.<br />
              <em>It is memory.</em>
            </h1>
            <div className="gold-divider" />
            <p className="about-hero__body">
              House of Joy was born from a simple belief: that African creativity deserves a global stage — not as an export, but as a living, breathing expression of identity and joy.
            </p>
            <p className="about-hero__body">
              We started in 2021 with a single artist, a collection of charcoal drawings, and a determination to show that African art could command the attention and prices it deserved. Today we work with artists and textile craftspeople across West and Central Africa.
            </p>
          </div>
          <div className="about-hero__image-stack">
            <div className="about-img about-img--1">
              <img src="https://placehold.co/340x440/0d0d1a/c9a84c?text=Studio" alt="Studio" />
            </div>
            <div className="about-img about-img--2">
              <img src="https://placehold.co/240x300/111120/d4af37?text=Craft" alt="Craft" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <p className="section-label">✦ What We Stand For</p>
          <h2 className="section-title" style={{ marginBottom: "3rem" }}>Our <em>Values</em></h2>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <span className="value-card__icon gold">{v.icon}</span>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="about-stats__bg" />
        <div className="container about-stats__inner">
          {[
            { num: "60+", label: "Countries Shipped To" },
            { num: "120+", label: "Original Works Sold" },
            { num: "18", label: "Artists Supported" },
            { num: "2021", label: "Founded" },
          ].map((s) => (
            <div key={s.label} className="stat">
              <p className="stat__num display">{s.num}</p>
              <p className="stat__label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section about-team">
        <div className="container">
          <p className="section-label">✦ The People</p>
          <h2 className="section-title" style={{ marginBottom: "3rem" }}>Meet the <em>Team</em></h2>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-card__img-wrap">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="team-card__info">
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta section">
        <div className="container">
          <div className="about-cta__card">
            <div className="about-cta__bg" />
            <div className="about-cta__content">
              <h2 className="section-title">Ready to bring <em>joy</em> home?</h2>
              <p>Explore our full collection of original drawings and traditional African wears.</p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
                <Link to="/shop?category=art" className="btn btn-gold">
                  Shop Art <ArrowRight size={15} />
                </Link>
                <Link to="/shop?category=wears" className="btn btn-outline">
                  Shop Wears
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
