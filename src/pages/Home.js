import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

const Home = ({ searchTerm, onToast }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      !searchTerm ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">🔥 Summer Sale — Up to 50% Off</div>
          <h1>
            Shop Everything You <span>Love</span>
          </h1>
          <p>
            Discover thousands of products across electronics, fashion, home & more.
            Fast delivery. Easy returns. Great prices.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}>
              Shop Now
            </button>
            <button className="btn-outline">View Deals</button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        {[["50K+", "Products"], ["2M+", "Happy Customers"], ["100+", "Brands"], ["Free", "Delivery"]].map(([num, label]) => (
          <div className="stat" key={label}>
            <div className="stat-num">{num}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      {/* Products */}
      <section className="shop-section" id="products">
        <div className="section-header">
          <h2 className="section-title">
            {searchTerm ? `Results for "${searchTerm}"` : "Featured Products"}
          </h2>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {!searchTerm && (
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>
            <p style={{ fontSize: "1.1rem" }}>No products found. Try a different search.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onToast={onToast} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
