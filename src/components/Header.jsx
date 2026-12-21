import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const links = [
  ["/", "Home"], ["/about", "About Us"], ["/products", "Products"],
  ["/cart", "Cart"], ["/checkout", "Check Out"], ["/faq", "FAQ"],
  ["/contact", "Contact"], ["/quick-request", "Quick Request"],
  ["/login", "Login"], ["/logout", "Log Out"],
  ["/forgot-password", "Forgot Password"], ["/privacy", "Privacy"],
  ["/terms", "Terms"]
];

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <div className="header-top">
        <img src="/images/kids-toy-shop.avif" alt="Toy collection" className="brand-image" />
        <div>
          <NavLink to="/" className="brand-name">KIDORA</NavLink>
          <p className="tagline">Where Little Dreams Become Big Adventures!</p>
        </div>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            {label}{to === "/cart" ? <span className="cart-count">{count}</span> : null}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
