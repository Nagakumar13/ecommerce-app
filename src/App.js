import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./pages/About";
import "./App.css";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <CartProvider>
      <Router>
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Routes>
          <Route path="/" element={<Home searchTerm={searchTerm} onToast={showToast} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <footer className="footer">
          Built with ❤️ using <span>React.js</span> · ShopMart E-Commerce Project
        </footer>
        {toast && <div className="toast">✅ {toast}</div>}
      </Router>
    </CartProvider>
  );
};

export default App;
