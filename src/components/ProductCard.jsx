import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onAddToCart }) {
  const { dispatch } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: "ADD_ITEM", payload: { ...product, selectedSize: product.sizes?.[0] || null } });
    dispatch({ type: "OPEN_CART" });
    if (onAddToCart) onAddToCart(product);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-card__img-wrap">
          <img src={product.image} alt={product.title} loading="lazy" />
          <div className="product-card__overlay" />
          {!product.inStock && <span className="product-card__badge badge-sold-out">Sold Out</span>}
          {product.inStock && product.featured && <span className="product-card__badge badge-featured">Featured</span>}
          {product.originalPrice && product.inStock && <span className="product-card__badge badge-sale">Sale</span>}
        </div>
        <div className="product-card__body">
          <p className="product-card__artist">{product.artist}</p>
          <h3 className="product-card__title">{product.title}</h3>
          <div className="product-card__price">
            <span className="current">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </Link>
      <div className="product-card__actions">
        <button
          className="btn btn-gold"
          style={{ flex: 1, justifyContent: "center", padding: "0.65rem 1rem" }}
          onClick={handleAdd}
          disabled={!product.inStock}
        >
          <ShoppingBag size={14} />
          {product.inStock ? "Add to Cart" : "Unavailable"}
        </button>
        <Link
          to={`/product/${product.id}`}
          className="btn btn-ghost"
          style={{ padding: "0.65rem 0.85rem" }}
          aria-label="View product"
        >
          <Eye size={14} />
        </Link>
      </div>
    </div>
  );
}
