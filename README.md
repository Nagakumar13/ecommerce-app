# 🛒 ShopMart – E-Commerce React App

A fully functional e-commerce web application built with **React.js**, **React Router**, and **Context API**. Perfect for a fresher's resume!

## ✨ Features

- 🛍️ Product listing with 8 products across 4 categories
- 🔍 Live search across products
- 🏷️ Category filter tabs (All, Electronics, Fashion, Accessories, Home)
- 🛒 Add to Cart / Remove / Update Quantity
- 💰 Cart with GST (18%) & shipping calculation
- 🌐 Multi-page routing (Home → Cart → About)
- 📱 Fully responsive design
- 🔔 Toast notifications when items added
- ⚡ Global state with React Context API + useReducer

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| React.js 18 | UI library |
| React Router v6 | Client-side routing |
| Context API + useReducer | Global cart state |
| HTML5 + CSS3 | Markup & styling |
| JavaScript ES6+ | Logic |

## 🚀 How to Run

```bash
# 1. Navigate to project folder
cd ecommerce-app

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# App opens at http://localhost:3000
```

## 📁 Project Structure

```
ecommerce-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js        # Navigation bar with search & cart
│   │   └── ProductCard.js   # Individual product card
│   ├── context/
│   │   └── CartContext.js   # Global cart state management
│   ├── data/
│   │   └── products.js      # Product data array
│   ├── pages/
│   │   ├── Home.js          # Product listing page
│   │   ├── Cart.js          # Shopping cart page
│   │   └── About.js         # About page
│   ├── App.js               # Root component + routing
│   ├── App.css              # Global styles
│   └── index.js             # Entry point
└── package.json
```

## 🎯 React Concepts Demonstrated

1. **Functional Components** – All components use modern function syntax
2. **React Hooks** – useState, useReducer, useContext, useEffect
3. **Context API** – CartContext provides global state to all components
4. **React Router v6** – BrowserRouter, Routes, Route, Link, useNavigate
5. **Props & State** – Proper data flow between parent/child components
6. **Conditional Rendering** – Empty cart state, active category, toast messages
7. **Array Methods** – filter(), map(), reduce() for products and cart logic
8. **Event Handling** – onClick, onChange handlers throughout

---
*Built for resume — Fresher React.js Project*
