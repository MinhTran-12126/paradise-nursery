import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sprout } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const items = useSelector((state) => state.cart.items);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><Sprout size={23} /></span>
        <span>Paradise <strong>Nursery</strong></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/cart" className="cart-link">
          <ShoppingBag size={19} /> Cart
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}
