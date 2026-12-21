import React, { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data.js";

export default function Products() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const shown = useMemo(() => products.filter((p) =>
    (filter === "All" || p.category === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
  ), [filter, search]);
  return (
    <section className="content-section">
      <p className="eyebrow">Find their next favourite</p><h1 className="page-title">Our Toy Collection</h1>
      <p>Choose a toy to add it to your cart. Your cart stays saved while you browse.</p>
      <div className="shop-tools"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search toys..." aria-label="Search toys" /><select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by category">{categories.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div className="product-grid">{shown.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      {shown.length === 0 && <p className="notice">No toys found. Try another search.</p>}
    </section>
  );
}
