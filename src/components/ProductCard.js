import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const StarRating = ({ rating }) => {
  return <span className="stars">{rating} ★</span>;
};

const ProductCard = ({ product, onToast }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    onToast(`"${product.name}" added to cart!`);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" style={{ animationDelay: `${(product.id % 8) * 0.06}s` }}>
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <StarRating rating={product.rating} />
          <span>({product.reviews})</span>
        </div>
        <div className="product-pricing">
          <span className="price">₹{product.price.toLocaleString()}</span>
          <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
          <span className="discount">{discount}% off</span>
        </div>
        <button
          className={`add-to-cart-btn ${added ? "added" : ""}`}
          onClick={handleAdd}
        >
          <span>{added ? "✓ Added!" : "Add to Cart"}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
