import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../store/FavoritesContext";

export default function ProductCard({ product, onAdd }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const price = product.price != null ? product.price.toFixed(2) : "0.00";

  
  const title = product.title || "Unknown Product";
  const image = product.image || "https://via.placeholder.com/200x200.png?text=No+Image";

  return (
    <div className="card h-100 shadow-sm position-relative">
      
      <button
        className="btn btn-light position-absolute top-0 end-0 m-2 border"
        onClick={() => toggleFavorite(product)}
        aria-label="Toggle favorite"
      >
        {isFavorite(product.id) ? "❤️" : "🤍"}
      </button>

    
      <img
        src={image}
        className="card-img-top p-3"
        alt={title}
        style={{ height: 200, objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title" style={{ minHeight: "3em" }}>
          {title}
        </h6>

        
        <p className="mb-1 text-muted small">{product.category || "Uncategorized"}</p>

    
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong className="fs-5">${price}</strong>
          <div>
            <button
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => onAdd(product)}
            >
              Add
            </button>
            <Link to={`/product/${product.id}`} className="btn btn-sm btn-primary">
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
