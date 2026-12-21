
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products, money } from "../data.js";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!cart.length) {
      setMessage("Add a toy to your cart before placing an order.");
      return;
    }

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your full name.";
    } else if (!/^[a-zA-Z\s]+$/.test(form.name.trim())) {
      newErrors.name = "Name should contain only letters.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Please enter your delivery address.";
    } else if (form.address.trim().length < 10) {
      newErrors.address = "Address must contain at least 10 characters.";
    }

    if (!form.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    if (!form.payment) {
      newErrors.payment = "Please select a payment method.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage("");
      return;
    }

    clearCart();
    setDone(true);
    setMessage("Thank you! Your demo order has been placed successfully.");
  };

  if (done) {
    return (
      <section className="content-section form-section">
        <div className="success-icon">✓</div>
        <h1>Order placed!</h1>
        <p>{message}</p>
        <Link className="button" to="/products">
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="content-section checkout-layout">
      <div>
        <p className="eyebrow">Almost there</p>
        <h1 className="page-title">Check Out</h1>
        <p>Enter your details to complete this demo order.</p>

        <form className="site-form" onSubmit={submit} noValidate>

          <h2>Customer Details</h2>

          <label>
            Full Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              aria-invalid={!!errors.phone}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </label>

          <h2>Delivery Address</h2>

          <label>
            Delivery Address
            <textarea
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your complete address"
              aria-invalid={!!errors.address}
            />
            {errors.address && <span className="error">{errors.address}</span>}
          </label>

          <label>
            City
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter your city"
              aria-invalid={!!errors.city}
            />
            {errors.city && <span className="error">{errors.city}</span>}
          </label>

          <label>
            PIN Code
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="Enter 6-digit PIN code"
              aria-invalid={!!errors.pincode}
            />
            {errors.pincode && <span className="error">{errors.pincode}</span>}
          </label>

          <h2>Payment Method</h2>

          <label>
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={form.payment === "Cash on Delivery"}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={form.payment === "UPI"}
              onChange={handleChange}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="Card"
              checked={form.payment === "Card"}
              onChange={handleChange}
            />
            Credit / Debit Card
          </label>

          {errors.payment && (
            <span className="error">{errors.payment}</span>
          )}

          <button type="submit">Place Order</button>

          {message && <p className="notice" role="status">{message}</p>}

        </form>
      </div>

      <aside className="order-summary">
        <h2>Order Summary</h2>

        {cart.length ? (
          cart.map((item) => {
            const p = products.find((x) => x.id === item.id);

            return p ? (
              <p key={item.id}>
                {p.name} × {item.quantity}
                <strong>{money(p.price * item.quantity)}</strong>
              </p>
            ) : null;
          })
        ) : (
          <p>Your cart is empty. Visit the products page to pick a toy.</p>
        )}

        <hr />

        <h3>
          Total <strong>{money(total)}</strong>
        </h3>

        <Link to="/products">Continue shopping</Link>
      </aside>
    </section>
  );
}
