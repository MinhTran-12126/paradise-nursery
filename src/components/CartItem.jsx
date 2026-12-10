import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/CartSlice';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="content-page cart-page">
      <div className="cart-title-row">
        <div>
          <span className="eyebrow">Your selection</span>
          <h1>Shopping Cart</h1>
          <p>{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</p>
        </div>
        <Link to="/plants" className="secondary-button"><ArrowLeft size={17} /> Continue Shopping</Link>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={44} />
          <h2>Your cart is looking a little empty</h2>
          <p>Find a plant that makes your space feel more like you.</p>
          <Link to="/plants" className="primary-button">Explore Plants</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-product-details">
                  <h3>{item.name}</h3>
                  <span className="muted">{item.category}</span>
                  <strong>${item.price.toFixed(2)} <small>/ each</small></strong>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button onClick={() => dispatch(decreaseQuantity(item.id))} disabled={item.quantity <= 1} aria-label="Decrease quantity"><Minus size={15} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQuantity(item.id))} aria-label="Increase quantity"><Plus size={15} /></button>
                </div>
                <div className="line-total">${(item.price * item.quantity).toFixed(2)}</div>
                <button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))} aria-label={`Remove ${item.name}`}><Trash2 size={18} /></button>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-line"><span>Items ({totalItems})</span><span>${total.toFixed(2)}</span></div>
            <div className="summary-line"><span>Delivery</span><span className="free-label">Free</span></div>
            <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
            <button className="checkout-button" onClick={() => window.alert('Coming Soon! Thank you for shopping at Paradise Nursery.')}>Checkout</button>
            <p className="secure-note">Checkout functionality is coming soon.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
