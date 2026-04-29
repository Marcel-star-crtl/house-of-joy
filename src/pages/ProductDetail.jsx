import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft, ZoomIn, CheckCircle, Truck, Shield } from "lucide-react";
import { getProductById, allProducts, CATEGORIES } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import "./ProductDetail.css";

// ── REST API Shape ─────────────────────────────────────────────────────────
// GET /api/products/:id
// Response: Product object
// ─────────────────────────────────────────────────────────────────────────

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { dispatch } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="product-not-found">
        <p>Product not found.</p>
        <Link to="/shop" className="btn btn-outline">Back to Shop</Link>
      </div>
    );
  }

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    dispatch({ type: "ADD_ITEM", payload: { ...product, selectedSize } });
    dispatch({ type: "OPEN_CART" });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="product-detail" style={{ paddingTop: "var(--nav-h)" }}>
      <div className="container">

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <button onClick={() => navigate(-1)} className="breadcrumb__back">
            <ArrowLeft size={15} /> Back
          </button>
          <span className="breadcrumb__sep">/</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb__sep">/</span>
          <Link to={`/shop?category=${product.category}`}>
            {product.category === CATEGORIES.ART ? "Art Drawings" : "African Wears"}
          </Link>
          <span className="breadcrumb__sep">/</span>
          <span>{product.title}</span>
        </nav>

        {/* Main Content */}
        <div className="pd-grid">
          {/* Gallery */}
          <div className="pd-gallery">
            <div className="pd-gallery__main">
              <img src={product.images[selectedImage]} alt={product.title} />
              {!product.inStock && <div className="pd-sold-out-overlay">Sold Out</div>}
            </div>
            {product.images.length > 1 && (
              <div className="pd-gallery__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`pd-gallery__thumb ${i === selectedImage ? "active" : ""}`}
                    onClick={() => setSelectedImage(i)}
                  >
                    <img src={img} alt={`View ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="pd-info">
            <p className="pd-info__category">
              {product.category === CATEGORIES.ART ? "Art Drawing" : "African Wear"}
            </p>
            <h1 className="pd-info__title">{product.title}</h1>
            <p className="pd-info__artist">by {product.artist}</p>

            <div className="pd-info__price-row">
              <span className="pd-info__price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="pd-info__price-original">${product.originalPrice.toFixed(2)}</span>
                  <span className="pd-info__discount">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}% off
                  </span>
                </>
              )}
            </div>

            <div className="gold-divider" />

            <p className="pd-info__desc">{product.description}</p>

            {/* Specs */}
            <div className="pd-specs">
              {product.medium && (
                <div className="pd-spec">
                  <span className="pd-spec__label">Medium</span>
                  <span className="pd-spec__val">{product.medium}</span>
                </div>
              )}
              {product.dimensions && (
                <div className="pd-spec">
                  <span className="pd-spec__label">Dimensions</span>
                  <span className="pd-spec__val">{product.dimensions}</span>
                </div>
              )}
              {product.edition && (
                <div className="pd-spec">
                  <span className="pd-spec__label">Edition</span>
                  <span className="pd-spec__val">{product.edition}</span>
                </div>
              )}
              {product.material && (
                <div className="pd-spec">
                  <span className="pd-spec__label">Material</span>
                  <span className="pd-spec__val">{product.material}</span>
                </div>
              )}
            </div>

            {/* Size Selector */}
            {product.sizes && (
              <div className="pd-sizes">
                <p className="pd-sizes__label">Size</p>
                <div className="pd-sizes__options">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      className={`pd-size-btn ${selectedSize === s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="pd-actions">
              <button
                className={`btn ${added ? "btn-ghost" : "btn-gold"} pd-add-btn`}
                onClick={handleAdd}
                disabled={!product.inStock}
              >
                {!product.inStock ? "Sold Out" : added ? <><CheckCircle size={16} /> Added!</> : <><ShoppingBag size={16} /> Add to Cart</>}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pd-trust">
              <div className="pd-trust-item">
                <Truck size={16} strokeWidth={1.5} />
                <span>Worldwide shipping — tracked & insured</span>
              </div>
              <div className="pd-trust-item">
                <Shield size={16} strokeWidth={1.5} />
                <span>Secure checkout via Stripe & PayPal</span>
              </div>
              <div className="pd-trust-item">
                <CheckCircle size={16} strokeWidth={1.5} />
                <span>Certificate of authenticity included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="pd-related section">
            <p className="section-label">✦ You Might Also Like</p>
            <h2 className="section-title" style={{ marginBottom: "2rem" }}>Related <em>Pieces</em></h2>
            <div className="product-grid">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
