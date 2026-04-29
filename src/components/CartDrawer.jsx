import React from "react";
import { Link } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { items, isOpen, dispatch, subtotal, totalItems } = useCart();

  const close = () => dispatch({ type: "CLOSE_CART" });

  const updateQty = (id, selectedSize, qty) =>
    dispatch({ type: "UPDATE_QTY", payload: { id, selectedSize, qty } });

  const remove = (id, selectedSize) =>
    dispatch({ type: "REMOVE_ITEM", payload: { id, selectedSize } });

  return (
    <>
      {/* Backdrop */}
      <div className={`cart-backdrop ${isOpen ? "cart-backdrop--open" : ""}`} onClick={close} />

      {/* Drawer */}
      <aside className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`}>
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Cart</h2>
            <p className="cart-drawer__subtitle">{totalItems} {totalItems === 1 ? "item" : "items"}</p>
          </div>
          <button className="cart-drawer__close" onClick={close} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={48} strokeWidth={1} />
              <p>Your cart is empty.</p>
              <button className="btn btn-outline" onClick={close}>Continue Shopping</button>
            </div>
          ) : (
            <ul className="cart-items">
              {items.map((item) => (
                <li key={`${item.id}-${item.selectedSize}`} className="cart-item">
                  <img src={item.image} alt={item.title} className="cart-item__img" />
                  <div className="cart-item__info">
                    <p className="cart-item__title">{item.title}</p>
                    {item.selectedSize && (
                      <p className="cart-item__size">Size: {item.selectedSize}</p>
                    )}
                    <p className="cart-item__price">${(item.price * item.quantity).toFixed(2)}</p>
                    <div className="cart-item__qty">
                      <button onClick={() => updateQty(item.id, item.selectedSize, item.quantity - 1)}>
                        <Minus size={12} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.selectedSize, item.quantity + 1)}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => remove(item.id, item.selectedSize)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span className="gold">${subtotal.toFixed(2)}</span>
            </div>
            <p className="cart-note">Shipping & taxes calculated at checkout</p>
            <Link to="/checkout" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }} onClick={close}>
              Proceed to Checkout
            </Link>
            <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }} onClick={close}>
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
