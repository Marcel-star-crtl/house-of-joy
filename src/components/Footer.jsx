import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="gold">✦</span> House of Joy
            </div>
            <p className="footer__tagline">
              Where African artistry meets the world. Original drawings, traditional wears — crafted with soul.
            </p>
            <div className="footer__socials">
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            </div>
          </div>

          {/* Shop */}
          <div className="footer__col">
            <h4 className="footer__col-title">Shop</h4>
            <ul>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?category=art">Art Drawings</Link></li>
              <li><Link to="/shop?category=wears">African Wears</Link></li>
              <li><Link to="/shop?featured=true">Featured</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div className="footer__col">
            <h4 className="footer__col-title">Info</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><a href="#">Commissions</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul>
              <li><a href="mailto:hello@houseofjoy.art">hello@houseofjoy.art</a></li>
              <li><span style={{ color: "var(--gray-3)" }}>Mon–Fri, 9am–6pm WAT</span></li>
            </ul>
            <div className="footer__payment-icons">
              <span className="payment-badge">PayPal</span>
              <span className="payment-badge">Stripe</span>
              <span className="payment-badge">Visa</span>
              <span className="payment-badge">MC</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} House of Joy. All rights reserved.</p>
          <p>Built with love for African art.</p>
        </div>
      </div>
    </footer>
  );
}
