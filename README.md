# ✦ House of Joy — Frontend

A bold, minimalistic eCommerce storefront for African art drawings and traditional wears.  
Built with **React 18**, **React Router v6**, and ready for **Stripe** and **PayPal** integration.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file and fill in your keys
cp .env.example .env

# 3. Start the development server
npm start
```

Opens at **http://localhost:3000**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css        — Fixed navigation with cart icon
│   ├── CartDrawer.jsx / .css    — Slide-out cart drawer
│   ├── ProductCard.jsx          — Reusable product card
│   └── Footer.jsx / .css        — Site footer
├── context/
│   └── CartContext.jsx          — Global cart state (useReducer + localStorage)
├── data/
│   └── products.js              — Placeholder product data (replace with API calls)
├── pages/
│   ├── Home.jsx / .css          — Hero, featured art, wears, commission CTA
│   ├── Shop.jsx / .css          — All products with filtering & sorting
│   ├── ProductDetail.jsx / .css — Single product with image gallery
│   ├── Checkout.jsx / .css      — 3-step checkout (info → shipping → payment)
│   └── About.jsx / .css         — Brand story, values, team, stats
├── services/
│   └── api.js                   — All REST endpoint contracts (documented)
├── App.jsx                      — Router + providers
└── index.css                    — Design tokens, global styles, utility classes
```

---

## 🔌 Backend Integration

All REST API contracts are documented in `src/services/api.js`.

### Endpoints the frontend expects:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (filterable by category, sort, inStock) |
| GET | `/api/products/:id` | Single product |
| GET | `/api/products/featured` | Featured products |
| POST | `/api/orders/create` | Create order + initiate payment |
| POST | `/api/orders/confirm` | Confirm payment |
| GET | `/api/orders/:id` | Get order details |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/contact` | Send contact message |
| POST | `/api/commissions` | Submit commission request |

### To switch from placeholder data to live API:
1. Set `REACT_APP_API_URL` in `.env`
2. In each page, replace imports from `../data/products` with calls to `ProductsAPI` from `../services/api`
3. Use `useEffect` + `useState` to fetch and display live data

---

## 💳 Payment Integration

### Stripe
```bash
npm install @stripe/react-stripe-js @stripe/stripe-js
```
- Set `REACT_APP_STRIPE_PUBLISHABLE_KEY` in `.env`
- In `Checkout.jsx`, replace the Stripe placeholder section with `<Elements>` + `<PaymentElement>`
- Backend returns `clientSecret` from `POST /api/orders/create`

### PayPal
```bash
npm install @paypal/react-paypal-js
```
- Set `REACT_APP_PAYPAL_CLIENT_ID` in `.env`
- Wrap `App.jsx` with `<PayPalScriptProvider>`
- In `Checkout.jsx`, replace the PayPal placeholder with `<PayPalButtons>`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--black` | `#08080d` |
| `--deep` | `#0d0d1a` |
| `--gold` | `#c9a84c` |
| `--white` | `#f5f0e8` |
| Font Display | Bebas Neue |
| Font Serif | Cormorant Garamond |
| Font Body | DM Sans |

---

## 📦 Build for Production

```bash
npm run build
```

Outputs to `/build` — ready for Netlify, Vercel, or any static host.

---

Made with soul for **House of Joy** 🌍✦
