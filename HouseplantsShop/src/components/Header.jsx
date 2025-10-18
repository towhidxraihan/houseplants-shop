import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
    const items = useSelector((s) => s.cart.items);
    const totalItems = Object.values(items).reduce(
      (sum, item) => sum + (item.quantity || 0),
      0
    );

  return (
    <header className="header">
      <Link to="/" className="brand-link">GreenHome</Link>
      <nav>
        <Link to="/products" className="nav-link">Shop</Link>
        <Link to="/cart" className="nav-link cart-link">Cart 🛒 <span className="cart-count">{totalItems}</span></Link>
      </nav>
    </header>
  );
}