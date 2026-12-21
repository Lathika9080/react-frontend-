import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Big smiles start with play</p>
          <h1>Little toys.<br />Big adventures.</h1>
          <p>Find joyful toys for curious minds, cozy cuddles and hours of imagination.</p>
          <Link className="button" to="/products">Shop all toys <span>→</span></Link>
        </div>
        <div className="hero-art" aria-label="Toy blocks and teddy bear" role="img"><span>🧸</span><span>🧱</span><span>🚙</span><span>🧩</span></div>
      </section>

      <section className="benefits">
        <div className="benefit"><strong>🎁 Thoughtful picks</strong><span>Playtime favorites for every age</span></div>
        <div className="benefit"><strong>🚚 Delivery help</strong><span>Ask our team about delivery</span></div>
        <div className="benefit"><strong>💛 Made for fun</strong><span>Discover, build and imagine</span></div>
        <div className="benefit"><strong>🛍️ Easy checkout</strong><span>A simple shopping flow</span></div>
      </section>

      <section className="content-section">
        <div className="section-heading"><div><p className="eyebrow">Explore the fun</p><h2>Shop by category</h2></div><Link to="/products">View all toys →</Link></div>
        <div className="category-grid">
          <Link className="category-card" to="/products"><span>🧸</span><strong>Soft toys</strong></Link>
          <Link className="category-card" to="/products"><span>🧩</span><strong>Puzzles & learning</strong></Link>
          <Link className="category-card" to="/products"><span>🧱</span><strong>Building toys</strong></Link>
          <Link className="category-card" to="/products"><span>🚗</span><strong>Cars & vehicles</strong></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading"><div><p className="eyebrow">Hand-picked fun</p><h2>Playtime favorites</h2><p>Hand-picked fun for little explorers.</p></div><Link to="/products">Shop all →</Link></div>
        <div className="product-grid">{products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="contact-banner"><div><p className="eyebrow">We are here to help</p><h2>Come play with us!</h2><p>Questions about a toy or an order? We’re happy to help.</p></div><Link className="button" to="/contact">Contact our team</Link></section>
    </>
  );
}
