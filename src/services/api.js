// ══════════════════════════════════════════════════════════════════════════
// HOUSE OF JOY — Frontend API Service
// Connects to the Node/Express/MongoDB backend.
// Set REACT_APP_API_URL in your .env file.  Default: http://localhost:4000
// ══════════════════════════════════════════════════════════════════════════

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

export const getToken = () => localStorage.getItem("hoj_token");
export const setToken = (t) => localStorage.setItem("hoj_token", t);
export const clearToken = () => {
  localStorage.removeItem("hoj_token");
  localStorage.removeItem("hoj_refresh_token");
};

const request = async (method, path, body, isFormData = false) => {
  const headers = {};
  if (!isFormData) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  if (res.status === 401) {
    const refreshToken = localStorage.getItem("hoj_refresh_token");
    if (refreshToken) {
      try {
        const rr = await fetch(`${BASE_URL}/api/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });
        const rd = await rr.json();
        if (rd.token) {
          setToken(rd.token);
          headers["Authorization"] = `Bearer ${rd.token}`;
          const retry = await fetch(`${BASE_URL}${path}`, {
            method, headers,
            body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
          });
          return retry.json();
        }
      } catch { clearToken(); }
    }
  }

  const data = await res.json();
  if (!data.success && res.status >= 400) throw new Error(data.error || `Error ${res.status}`);
  return data;
};

const get  = (p)    => request("GET",    p);
const post = (p, b) => request("POST",   p, b);
const patch= (p, b) => request("PATCH",  p, b);
const del  = (p)    => request("DELETE", p);
const postForm = (p, b) => request("POST", p, b, true);

// ── AUTH ──────────────────────────────────────────────────────────────────
export const AuthAPI = {
  register: async (data) => {
    const res = await post("/api/auth/register", data);
    if (res.token) { setToken(res.token); localStorage.setItem("hoj_refresh_token", res.refreshToken); }
    return res;
  },
  login: async (data) => {
    const res = await post("/api/auth/login", data);
    if (res.token) { setToken(res.token); localStorage.setItem("hoj_refresh_token", res.refreshToken); }
    return res;
  },
  logout: () => { clearToken(); return post("/api/auth/logout"); },
  getMe: () => get("/api/auth/me"),
  updateMe: (data) => patch("/api/auth/me", data),
  forgotPassword: (email) => post("/api/auth/forgot-password", { email }),
  resetPassword: (token, password) => post("/api/auth/reset-password", { token, password }),
  verifyEmail: (token) => get(`/api/auth/verify-email?token=${token}`),
};

// ── PRODUCTS ──────────────────────────────────────────────────────────────
export const ProductsAPI = {
  // GET /api/products?category=art&sort=featured&page=1&limit=12
  getAll: (params = {}) => {
    const q = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([,v]) => v != null && v !== ""))).toString();
    return get(`/api/products${q ? `?${q}` : ""}`);
  },
  getFeatured: () => get("/api/products/featured"),
  getById:     (id) => get(`/api/products/${id}`),
  getRelated:  (id) => get(`/api/products/${id}/related`),
  toggleWishlist: (id) => post(`/api/products/${id}/wishlist`),
  // Admin
  create: (formData) => postForm("/api/products", formData),
  update: (id, data) => patch(`/api/products/${id}`, data),
  remove: (id) => del(`/api/products/${id}`),
};

// ── ORDERS ────────────────────────────────────────────────────────────────
export const OrdersAPI = {
  /**
   * POST /api/orders/create
   * Body: { items, customer, shippingAddress, shippingMethod, paymentMethod }
   * Stripe response:  { orderId, orderNumber, clientSecret }
   * PayPal response:  { orderId, orderNumber, paypalOrderId, approveUrl }
   */
  create:  (data) => post("/api/orders/create", data),
  confirm: (orderId, paymentId) => post("/api/orders/confirm", { orderId, paymentId }),
  getById: (id, email) => get(`/api/orders/${id}${email ? `?email=${encodeURIComponent(email)}` : ""}`),
  getMyOrders: () => get("/api/orders/my/orders"),
  // Admin
  getAll: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return get(`/api/orders${q ? `?${q}` : ""}`);
  },
  updateStatus: (id, data) => patch(`/api/orders/${id}/status`, data),
};

// ── CONTACT & COMMISSIONS ─────────────────────────────────────────────────
export const ContactAPI = {
  send:       (data) => post("/api/contact", data),
  commission: (data) => post("/api/commissions", data),
  getCommissions:    (params = {}) => get(`/api/commissions?${new URLSearchParams(params)}`),
  updateCommission:  (id, data)   => patch(`/api/commissions/${id}`, data),
};

// ── ADMIN ─────────────────────────────────────────────────────────────────
export const AdminAPI = {
  getStats: () => get("/api/admin/stats"),
  getUsers: (params = {}) => get(`/api/admin/users?${new URLSearchParams(params)}`),
};

export default { AuthAPI, ProductsAPI, OrdersAPI, ContactAPI, AdminAPI };
