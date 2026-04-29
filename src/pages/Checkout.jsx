import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Lock, CreditCard, Wallet } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

// ── REST API Shapes ────────────────────────────────────────────────────────
// POST /api/orders/create
//   Body: { items, customer, shippingAddress, paymentMethod }
//   Response: { orderId, clientSecret (for Stripe) | paypalOrderId }
//
// POST /api/orders/confirm
//   Body: { orderId, paymentId }
//   Response: { success, orderNumber }
// ─────────────────────────────────────────────────────────────────────────

const SHIPPING_RATES = {
  standard: { label: "Standard (7–14 days)", price: 15 },
  express: { label: "Express (3–5 days)", price: 35 },
  overnight: { label: "Overnight (1–2 days)", price: 65 },
};

export default function Checkout() {
  const { items, subtotal, dispatch } = useCart();
  const [step, setStep] = useState(1); // 1=info, 2=shipping, 3=payment, 4=confirmation
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [shipping, setShipping] = useState("standard");
  const [processing, setProcessing] = useState(false);

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", country: "", zip: "",
  });

  const shippingRate = SHIPPING_RATES[shipping].price;
  const tax = subtotal * 0.05; // 5% tax placeholder
  const total = subtotal + shippingRate + tax;

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async () => {
    setProcessing(true);
    // ── Placeholder for real payment integration ──────────────────────────
    // For Stripe: create payment intent via POST /api/orders/create
    //   then use Stripe.js to confirm payment with clientSecret
    //
    // For PayPal: load PayPal SDK, create order via POST /api/orders/create
    //   then use PayPal Buttons component to complete payment
    //
    // On success: POST /api/orders/confirm → then navigate to /order-success
    // ─────────────────────────────────────────────────────────────────────
    setTimeout(() => {
      setProcessing(false);
      setStep(4);
      dispatch({ type: "CLEAR_CART" });
    }, 2000);
  };

  if (items.length === 0 && step !== 4) {
    return (
      <div className="checkout-empty" style={{ paddingTop: "var(--nav-h)" }}>
        <ShoppingBag size={48} strokeWidth={1} />
        <p>Your cart is empty.</p>
        <Link to="/shop" className="btn btn-gold">Shop Now</Link>
      </div>
    );
  }

  if (step === 4) {
    return (
      <main className="checkout-page" style={{ paddingTop: "var(--nav-h)" }}>
        <div className="container checkout-success">
          <div className="success-icon">✦</div>
          <h1 className="section-title">Order Placed!</h1>
          <p>Thank you for your purchase. A confirmation email will be sent to <strong>{form.email || "your inbox"}</strong>.</p>
          <p className="success-note">Your piece will be carefully packaged and shipped with love from House of Joy.</p>
          <Link to="/shop" className="btn btn-gold">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page" style={{ paddingTop: "var(--nav-h)" }}>
      <div className="container">
        <div className="checkout-header">
          <Link to="/" className="checkout-logo">
            <span className="gold">✦</span> House of Joy
          </Link>
          <div className="checkout-steps">
            {["Info", "Shipping", "Payment"].map((s, i) => (
              <React.Fragment key={s}>
                <button
                  className={`checkout-step ${step > i + 1 ? "done" : ""} ${step === i + 1 ? "active" : ""}`}
                  onClick={() => step > i + 1 && setStep(i + 1)}
                >
                  <span className="checkout-step__num">{step > i + 1 ? "✓" : i + 1}</span>
                  <span className="checkout-step__label">{s}</span>
                </button>
                {i < 2 && <span className="checkout-step__line" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="checkout-grid">
          {/* Form */}
          <div className="checkout-form-col">

            {/* Step 1 — Contact & Address */}
            {step === 1 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Contact Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input name="firstName" value={form.firstName} onChange={handleFormChange} placeholder="Kwame" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={handleFormChange} placeholder="Mensah" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleFormChange} placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone (optional)</label>
                  <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="+1 (555) 000-0000" />
                </div>

                <h2 className="checkout-section__title" style={{ marginTop: "2rem" }}>Shipping Address</h2>
                <div className="form-group">
                  <label>Street Address</label>
                  <input name="address" value={form.address} onChange={handleFormChange} placeholder="123 Art Lane" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input name="city" value={form.city} onChange={handleFormChange} placeholder="Accra" />
                  </div>
                  <div className="form-group">
                    <label>ZIP / Postcode</label>
                    <input name="zip" value={form.zip} onChange={handleFormChange} placeholder="00233" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input name="country" value={form.country} onChange={handleFormChange} placeholder="Ghana" />
                </div>

                <button className="btn btn-gold checkout-next-btn" onClick={() => setStep(2)}>
                  Continue to Shipping
                </button>
              </div>
            )}

            {/* Step 2 — Shipping Method */}
            {step === 2 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Shipping Method</h2>
                <div className="shipping-options">
                  {Object.entries(SHIPPING_RATES).map(([key, val]) => (
                    <label key={key} className={`shipping-option ${shipping === key ? "active" : ""}`}>
                      <input type="radio" name="shipping" value={key} checked={shipping === key} onChange={() => setShipping(key)} />
                      <div className="shipping-option__info">
                        <span className="shipping-option__label">{val.label}</span>
                      </div>
                      <span className="shipping-option__price">${val.price.toFixed(2)}</span>
                    </label>
                  ))}
                </div>
                <p className="shipping-note">All art is shipped in archival-grade protective packaging. Fragile items are insured.</p>
                <div className="checkout-nav">
                  <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn btn-gold" onClick={() => setStep(3)}>Continue to Payment</button>
                </div>
              </div>
            )}

            {/* Step 3 — Payment */}
            {step === 3 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Payment Method</h2>
                <div className="payment-methods">
                  <label className={`payment-method ${paymentMethod === "stripe" ? "active" : ""}`}>
                    <input type="radio" name="payment" value="stripe" checked={paymentMethod === "stripe"} onChange={() => setPaymentMethod("stripe")} />
                    <CreditCard size={18} />
                    <span>Credit / Debit Card (Stripe)</span>
                  </label>
                  <label className={`payment-method ${paymentMethod === "paypal" ? "active" : ""}`}>
                    <input type="radio" name="payment" value="paypal" checked={paymentMethod === "paypal"} onChange={() => setPaymentMethod("paypal")} />
                    <Wallet size={18} />
                    <span>PayPal</span>
                  </label>
                </div>

                {paymentMethod === "stripe" && (
                  <div className="stripe-placeholder">
                    {/* 
                      ── Stripe Integration ─────────────────────────────────
                      1. npm install @stripe/react-stripe-js @stripe/stripe-js
                      2. Wrap with <Elements stripe={stripePromise} options={{clientSecret}}>
                      3. Replace this div with <PaymentElement />
                      4. Use useStripe() + useElements() hooks to confirmPayment
                      
                      Backend: POST /api/orders/create returns { clientSecret }
                      ─────────────────────────────────────────────────────── 
                    */}
                    <div className="form-group">
                      <label>Card Number</label>
                      <div className="stripe-field-placeholder">
                        <span>···· ···· ···· ····</span>
                        <CreditCard size={16} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry</label>
                        <div className="stripe-field-placeholder"><span>MM / YY</span></div>
                      </div>
                      <div className="form-group">
                        <label>CVC</label>
                        <div className="stripe-field-placeholder"><span>···</span></div>
                      </div>
                    </div>
                    <p className="stripe-note">
                      <Lock size={12} /> Secured by Stripe — your card details are never stored by us.
                    </p>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="paypal-placeholder">
                    {/* 
                      ── PayPal Integration ────────────────────────────────
                      1. npm install @paypal/react-paypal-js
                      2. Wrap app with <PayPalScriptProvider options={{ clientId: "..." }}>
                      3. Replace this div with:
                         <PayPalButtons
                           createOrder={() => fetch('/api/orders/create', {...}).then(r=>r.json()).then(d=>d.paypalOrderId)}
                           onApprove={(data) => fetch('/api/orders/confirm', { body: JSON.stringify({orderId: data.orderID}) })}
                         />
                      ─────────────────────────────────────────────────────
                    */}
                    <div className="paypal-btn-mock">
                      <span>PayPal</span>
                    </div>
                    <p className="stripe-note">You'll be redirected to PayPal to complete your purchase securely.</p>
                  </div>
                )}

                <div className="checkout-nav" style={{ marginTop: "1.5rem" }}>
                  <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn btn-gold" onClick={handlePlaceOrder} disabled={processing}>
                    {processing ? "Processing..." : `Place Order — $${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3 className="checkout-summary__title">Order Summary</h3>
            <ul className="checkout-summary__items">
              {items.map((item) => (
                <li key={`${item.id}-${item.selectedSize}`} className="summary-item">
                  <div className="summary-item__img-wrap">
                    <img src={item.image} alt={item.title} />
                    <span className="summary-item__qty">{item.quantity}</span>
                  </div>
                  <div className="summary-item__info">
                    <p className="summary-item__title">{item.title}</p>
                    {item.selectedSize && <p className="summary-item__size">Size: {item.selectedSize}</p>}
                  </div>
                  <span className="summary-item__price">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span>${shippingRate.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax (5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="total-row total-row--grand">
                <span>Total</span>
                <span className="gold">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
