import React from "react";
import { useFavorites } from "../store/FavoritesContext";
import ProductCard from "../components/ProductCard";
import { useCart } from "../store/CartContext";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const { dispatch } = useCart();

  return (
    <div className="container py-4">
      <h1 className="h3 mb-4">Your Favorites ❤️</h1>
      {favorites.length === 0 ? (
        <p className="text-muted">No favorite items yet. Go add some!</p>
      ) : (
        <div className="row g-3">
          {favorites.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard
                product={p}
                onAdd={() => dispatch({ type: "ADD", payload: p })}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
