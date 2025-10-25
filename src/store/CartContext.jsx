import React, { createContext, useContext, useEffect, useReducer } from 'react'


const CartContext = createContext()


const init = () => JSON.parse(localStorage.getItem('cart') || '[]')


function reducer(state, action) {
switch (action.type) {
case 'ADD': {
const existing = state.find(i => i.id === action.payload.id)
if (existing) return state.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)
return [...state, { ...action.payload, qty: 1 }]
}
case 'SET_QTY':
return state.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i)
case 'REMOVE':
return state.filter(i => i.id !== action.payload)
case 'CLEAR':
return []
default:
return state
}
}


export function CartProvider({ children }) {
const [cart, dispatch] = useReducer(reducer, [], init)


useEffect(() => {
localStorage.setItem('cart', JSON.stringify(cart))
}, [cart])


return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>
}


export function useCart() { return useContext(CartContext) }