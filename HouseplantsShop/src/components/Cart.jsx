import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increase, decrease, removeFromCart } from '../redux/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const itemList = Object.values(items);

  const totalCost = itemList.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalItems = itemList.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className="cart-page">
      <h2>Your Cart</h2>
      {itemList.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {itemList.map((i) => (
              <li key={i.id}>
                <img src={i.img} alt={i.name} width="80" />
                <div>
                  <strong>{i.name}</strong>
                  <p>£{i.price}</p>
                  <p>Qty: {i.quantity}</p>
                  <button onClick={() => dispatch(increase(i.id))}>+</button>
                  <button onClick={() => dispatch(decrease(i.id))}>-</button>
                  <button onClick={() => dispatch(removeFromCart(i.id))}>🗑️ Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <h3>Total items: {totalItems}</h3>
          <h3>Total cost: £{totalCost.toFixed(2)}</h3>
        </>
      )}
    </main>
  );
}