import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/CartSlice';
import plants from '../data/plants';
import { Check, ShoppingCart } from 'lucide-react';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const categories = [...new Set(plants.map((plant) => plant.category))];

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="content-page products-page">
      <div className="section-heading">
        <span className="eyebrow">The plant collection</span>
        <h1>Find your new favourite</h1>
        <p>Explore our houseplants, selected to bring a fresh feel to your home.</p>
      </div>

      {categories.map((category) => (
        <section className="plant-category" key={category}>
          <div className="category-heading">
            <h2>{category}</h2>
            <span>{plants.filter((plant) => plant.category === category).length} plants</span>
          </div>
          <div className="product-grid">
            {plants.filter((plant) => plant.category === category).map((plant) => (
              <article className="product-card" key={plant.id}>
                <div className="product-image-wrap">
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <span className="product-tag">Houseplant</span>
                </div>
                <div className="product-info">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="product-bottom">
                    <strong>${plant.price.toFixed(2)}</strong>
                    <button
                      className={`add-button ${isInCart(plant.id) ? 'added' : ''}`}
                      onClick={() => dispatch(addToCart(plant))}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id) ? <><Check size={16} /> Added</> : <><ShoppingCart size={16} /> Add to Cart</>}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
