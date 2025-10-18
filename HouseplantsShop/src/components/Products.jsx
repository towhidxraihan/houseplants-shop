import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';


// import local images
import fiddleImg from '../assets/images/fiddle.jpg';
import snakeImg from '../assets/images/snake.jpg';
import aloeImg from '../assets/images/aloe.jpg';
import jadeImg from '../assets/images/jade.jpg';
import peaceImg from '../assets/images/peace.jpg';
import orchidImg from '../assets/images/orchid.jpg';

const PLANTS = [
    { id: 'p1', name: 'Fiddle Leaf Fig', price: 45, category: 'Indoor', img: fiddleImg },
    { id: 'p2', name: 'Snake Plant', price: 25, category: 'Indoor', img: snakeImg },
    { id: 'p3', name: 'Aloe Vera', price: 12.75, category: 'Succulent', img: aloeImg },
    { id: 'p4', name: 'Jade Plant', price: 18.5, category: 'Succulent', img: jadeImg },
    { id: 'p5', name: 'Peace Lily', price: 22, category: 'Flowering', img: peaceImg },
    { id: 'p6', name: 'Orchid', price: 34, category: 'Flowering', img: orchidImg }
  ];

export default function Products() {
  const dispatch = useDispatch();
  const items = useSelector(s => s.cart.items);
  const addedIds = new Set(Object.keys(items));

  const categories = {};
  PLANTS.forEach(p => {
    categories[p.category] = categories[p.category] || [];
    categories[p.category].push(p);
  });

  return (
    <main className="products-page">
      <h2>Our Plants</h2>
      {Object.keys(categories).map(cat => (
        <section key={cat} className="category">
          <h3>{cat}</h3>
          <div className="grid">
            {categories[cat].map(p => (
              <article key={p.id} className="plant-card">
                <img src={p.img} alt={p.name} className="thumb" />
                <div className="plant-info">
                  <div>
                    <strong>{p.name}</strong>
                    <div>£{p.price.toFixed(2)}</div>
                  </div>
                  <button className="btn" onClick={() => dispatch(addToCart(p))} disabled={addedIds.has(p.id)}>
                    {addedIds.has(p.id) ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}