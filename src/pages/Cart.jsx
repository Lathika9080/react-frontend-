import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products, money } from "../data.js";

export default function Cart() {
  const { cart, total, changeQuantity, removeFromCart } = useCart();
  return <section className="content-section">
    <p className="eyebrow">Your playtime picks</p><h1 className="page-title">Shopping Cart</h1>
    {cart.length === 0 ? <div className="empty-state"><div>🛍️</div><h2>Your cart is empty</h2><p>Find something fun for playtime!</p><Link className="button" to="/products">Explore toys</Link></div> :
      <>
        <div className="cart-list">{cart.map((item) => {
          const product = products.find((p) => p.id === item.id);
          if (!product) return null;
          return <article className="cart-item" key={item.id}>
            <div className="cart-item-art">{product.emoji}</div><div className="cart-item-info"><h3>{product.name}</h3><p>{money(product.price)} each</p></div>
            <div className="quantity-controls"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><strong>{item.quantity}</strong><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button></div>
            <strong className="line-total">{money(product.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
          </article>;
        })}</div>
        <div className="cart-summary"><h2>Total: {money(total)}</h2><Link className="button" to="/checkout">Continue to checkout →</Link></div>
      </>
    }
  </section>;
}
