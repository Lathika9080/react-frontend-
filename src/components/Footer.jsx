import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h2>KIDORA</h2>
        <p>Where Little Dreams Become Big Adventures!</p>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link>
        <Link to="/privacy">Privacy</Link><Link to="/terms">Terms and Policy</Link>
      </div>
      <p className="copyright">© 2026 KIDORA. All Rights Reserved.</p>
    </footer>
  );
}
