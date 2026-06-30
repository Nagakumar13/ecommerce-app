import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = totalPrice > 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shipping + tax;

  const handleCheckout = () => {
    alert("🎉 Order placed successfully! Thank you for shopping with ShopMart.");
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart</h2>
        <div className="cart-empty">
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🛒</div>
          <p>Your cart is empty. Start shopping!</p>
          <button className="btn-primary" onClick={() => navigate("/")}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart ({items.length} item{items.length !== 1 ? "s" : ""})</h2>

      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</p>
                <div className="qty-control">
                  <button
                    className="qty-btn"
                    onClick={() => item.qty > 1 ? updateQty(item.id, item.qty - 1) : removeFromCart(item.id)}
                  >
                    −
                  </button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>
                    +
                  </button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)} title="Remove">✕</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
          <div className="summary-row"><span>GST (18%)</span><span>₹{tax.toLocaleString()}</span></div>
          <div className="summary-row total"><span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
          {shipping === 0 && (
            <p style={{ fontSize: "0.78rem", color: "var(--success)", marginTop: "0.5rem" }}>
              ✓ You qualify for free shipping!
            </p>
          )}
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout →
          </button>
          <button
            style={{ width: "100%", background: "none", border: "none", color: "var(--muted)", marginTop: "0.8rem", fontSize: "0.85rem", textDecoration: "underline" }}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
