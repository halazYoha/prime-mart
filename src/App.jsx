
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import FavoritesPage from "./pages/FavoritesPage";
import CartPage from "./pages/CartPage";

import { CartProvider, useCart } from "./store/CartContext";
import { FavoritesProvider, useFavorites } from "./store/FavoritesContext";


function Navbar() {
  const { favorites } = useFavorites(); 
  const { cart } = useCart(); 

  const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-primary">
          Prime Mart
        </Link>

        <div className="d-flex align-items-center">
          <Link
            to="/favorites"
            className="btn btn-outline-danger me-2 position-relative"
          >
            ❤️ Favorites
            {favorites.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="btn btn-outline-primary position-relative"
          >
            🛒 Cart
            {cart.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
function AppContent() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cart" element={<CartPage />} /> {/* <-- ADD THIS */}
        </Routes>
      </main>

      <footer className="bg-white py-3 mt-auto text-center small text-muted">
        © {new Date().getFullYear()} Prime Mart — Built with React + Bootstrap
      </footer>
    </div>
  );
}


export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </FavoritesProvider>
  );
}
