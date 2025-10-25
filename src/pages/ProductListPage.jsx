import React, { useEffect, useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../store/CartContext"; 
import axios from "axios";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const { dispatch } = useCart();

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        const [pRes, cRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/products'),
          axios.get('https://fakestoreapi.com/products/categories')
        ]);
        if (mounted) setProducts(pRes.data);
        if (mounted) setCategories(['all', ...cRes.data]);
      } catch (err) { console.error(err); }
      finally { if (mounted) setLoading(false); }
    }
    load();
    return () => { mounted = false; }
  }, []);

  const filtered = useMemo(() => products.filter(p => {
    if (category !== 'all' && p.category !== category) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [products, search, category]);

  if (loading) return <div className="text-center py-5">Loading products...</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex gap-2">
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            className="form-control" 
            placeholder="Search products" 
          />
          <select 
            value={category} 
            onChange={e => setCategory(e.target.value)} 
            className="form-select" 
            style={{ width: 200 }}
          >
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-3">
        {filtered.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard product={p} onAdd={() => dispatch({ type: 'ADD', payload: p })} />
          </div>
        ))}
      </div>
    </div>
  );
}
