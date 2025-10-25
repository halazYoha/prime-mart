import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../store/CartContext'


export default function ProductDetailsPage() {
const { id } = useParams()
const [product, setProduct] = useState(null)
const [loading, setLoading] = useState(true)
const { dispatch } = useCart()


useEffect(() => {
let mounted = true
async function load() {
try {
setLoading(true)
const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
if (mounted) setProduct(res.data)
} catch (err) { console.error(err) }
finally { if (mounted) setLoading(false) }
}
load()
return () => { mounted = false }
}, [id])


if (loading) return <div className="d-flex justify-content-center py-5"><div className="spinner-border" /></div>
if (!product) return <div className="container py-5">Product not found.</div>


return (
<div className="container py-4">
<div className="row g-4">
<div className="col-12 col-md-5">
<div className="card p-3">
<img src={product.image} alt={product.title} style={{ width: '100%', height: 350, objectFit: 'contain' }} />
</div>
</div>
<div className="col-12 col-md-7">
<h2 className="h5">{product.title}</h2>
<p className="text-muted">{product.category}</p>
<h3 className="my-3">${product.price.toFixed(2)}</h3>
<p>{product.description}</p>
<div className="d-flex gap-2">
<button className="btn btn-primary" onClick={() => dispatch({ type: 'ADD', payload: product })}>Add to Cart</button>
<Link to="/" className="btn btn-outline-secondary">Back</Link>
</div>
</div>
</div>
</div>
)
}