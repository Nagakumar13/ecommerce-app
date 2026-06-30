import React from "react";

const About = () => (
  <div style={{ maxWidth: 800, margin: "1.6rem auto", padding: "1.5rem", background: "#fff", borderRadius: 4, boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
    <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem", color: "#212121" }}>
      About ShopMart
    </h2>
    <p style={{ color: "#555", lineHeight: 1.8, marginBottom: "1rem" }}>
      ShopMart is a modern e-commerce platform built with React.js, styled in the familiar
      Flipkart-inspired look — blue header, yellow/orange accents, and a clean card-based
      product grid.
    </p>
    <p style={{ color: "#555", lineHeight: 1.8, marginBottom: "2rem" }}>
      This project demonstrates React concepts including component architecture, Context API for
      global state management, React Router for navigation, and responsive design.
    </p>

    <h3 style={{ fontWeight: 700, marginBottom: "1rem", color: "#212121" }}>Tech Stack</h3>
    <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "2rem" }}>
      {["React.js", "React Router v6", "Context API", "HTML5", "CSS3", "JavaScript ES6+"].map(tech => (
        <span
          key={tech}
          style={{
            background: "#2874f0",
            color: "#fff",
            padding: "0.4rem 1rem",
            borderRadius: 2,
            fontSize: "0.82rem",
            fontWeight: 600,
          }}
        >
          {tech}
        </span>
      ))}
    </div>

    <h3 style={{ fontWeight: 700, marginBottom: "1rem", color: "#212121" }}>Key Features</h3>
    <ul style={{ color: "#555", lineHeight: 2, paddingLeft: "1.2rem" }}>
      <li>Product listing with category filtering & live search</li>
      <li>Add to cart / Remove / Update quantity</li>
      <li>Cart total with GST & shipping calculation</li>
      <li>Global state with React Context API</li>
      <li>Multi-page routing with React Router</li>
      <li>Flipkart-inspired UI with responsive layout</li>
    </ul>
  </div>
);

export default About;
