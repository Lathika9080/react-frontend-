import React, { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { money } from "../data.js";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1000);
  };
  return (
    <article className="product-card">
      <div className="product-art" aria-hidden="true">{product.emoji}</div>
      <div className="product-card-content">
        <span className="product-tag">{product.tag}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom"><strong className="price">{money(product.price)}</strong><button type="button" onClick={handleAdd}>{added ? "Added ✓" : "Add to cart"}</button></div>
      </div>
    </article>
  );
}
