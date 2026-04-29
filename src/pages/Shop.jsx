import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { allProducts, CATEGORIES } from "../data/products";
import "./Shop.css";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name A–Z" },
];

// ── REST API Shape (for backend integration) ──────────────────────────────
// GET /api/products?category=art&sort=featured&inStock=true
// Response: { products: Product[], total: number, page: number }
// ─────────────────────────────────────────────────────────────────────────

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);

  const categoryParam = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(categoryParam || "all");
  const [showInStock, setShowInStock] = useState(false);
  const [priceMax, setPriceMax] = useState(500);

  useEffect(() => {
    if (categoryParam) setActiveCategory(categoryParam);
  }, [categoryParam]);

  const setCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === "all") searchParams.delete("category");
    else searchParams.set("category", cat);
    setSearchParams(searchParams);
  };

  const filtered = useMemo(() => {
    let list = allProducts;
    if (activeCategory !== "all") list = list.filter((p) => p.category === activeCategory);
    if (showInStock) list = list.filter((p) => p.inStock);
    list = list.filter((p) => p.price <= priceMax);
    switch (sort) {
      case "price-asc": return [...list].sort((a, b) => a.price - b.price);
      case "price-desc": return [...list].sort((a, b) => b.price - a.price);
      case "name-asc": return [...list].sort((a, b) => a.title.localeCompare(b.title));
      default: return [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [activeCategory, showInStock, priceMax, sort]);

  return (
    <main className="shop-page" style={{ paddingTop: "var(--nav-h)" }}>
      <div className="container">

        {/* Page Header */}
        <div className="shop-header">
          <div>
            <p className="section-label">✦ The Collection</p>
            <h1 className="section-title">
              {activeCategory === "all" ? "All Products" :
               activeCategory === "art" ? <><em>Art</em> Drawings</> :
               <>African <em>Wears</em></>}
            </h1>
          </div>
          <p className="shop-count">{filtered.length} {filtered.length === 1 ? "piece" : "pieces"}</p>
        </div>

        {/* Category Tabs */}
        <div className="shop-tabs">
          {[{ key: "all", label: "Everything" }, { key: CATEGORIES.ART, label: "Art Drawings" }, { key: CATEGORIES.WEARS, label: "African Wears" }].map(({ key, label }) => (
            <button
              key={key}
              className={`shop-tab ${activeCategory === key ? "active" : ""}`}
              onClick={() => setCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="shop-layout">
          {/* Sidebar Filters */}
          <aside className={`shop-filters ${filterOpen ? "shop-filters--open" : ""}`}>
            <div className="shop-filters__header">
              <h3>Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="shop-filters__close"><X size={18} /></button>
            </div>

            <div className="filter-group">
              <p className="filter-label">Sort</p>
              {SORT_OPTIONS.map((opt) => (
                <label key={opt.value} className="filter-radio">
                  <input type="radio" name="sort" value={opt.value} checked={sort === opt.value} onChange={() => setSort(opt.value)} />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <p className="filter-label">Availability</p>
              <label className="filter-toggle">
                <input type="checkbox" checked={showInStock} onChange={(e) => setShowInStock(e.target.checked)} />
                <span className="toggle-track"><span className="toggle-thumb" /></span>
                <span>In Stock Only</span>
              </label>
            </div>

            <div className="filter-group">
              <p className="filter-label">Max Price: <span className="gold">${priceMax}</span></p>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-range-labels"><span>$50</span><span>$500</span></div>
            </div>
          </aside>

          {/* Products */}
          <div className="shop-main">
            {/* Mobile filter toggle */}
            <div className="shop-toolbar">
              <button className="btn btn-ghost shop-filter-btn" onClick={() => setFilterOpen(true)}>
                <SlidersHorizontal size={15} /> Filters & Sort
              </button>
              <p className="shop-toolbar__count">{filtered.length} results</p>
            </div>

            {filtered.length > 0 ? (
              <div className="product-grid">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="shop-empty">
                <p>No products match your filters.</p>
                <button className="btn btn-outline" onClick={() => { setShowInStock(false); setPriceMax(500); }}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
