import React from "react";
import { useCart } from "../store/CartContext";

export default function CartPage() {
  const { cart, dispatch } = useCart();

  const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0);

  return (
    <div className="container py-4">
      <h2>My Cart 🛒</h2>
      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <div className="list-group">
          {cart.map(item => (
            <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{item.title || "Unknown Product"}</strong> x {item.qty || 1}
                <p>${((item.price || 0) * (item.qty || 1)).toFixed(2)}</p>
              </div>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-3">
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
          <button
            className="btn btn-primary mt-2"
            onClick={() => dispatch({ type: "CLEAR" })}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}
