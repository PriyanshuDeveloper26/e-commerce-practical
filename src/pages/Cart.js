import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../store/slices/cartSlice";
import { Link } from "react-router-dom";

export default function Cart(){
  const { items } = useSelector(s => s.cart);
  const dispatch = useDispatch();
  const total = items.reduce((s,i) => s + i.price * i.quantity, 0);

  if (!items.length) return <div className="text-center">Your cart is empty. <Link to="/">Shop now</Link></div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
      {items.map(it => (
        <div key={it.productId} className="flex items-center gap-4 border-b py-3">
          <img src={it.thumbnail} alt={it.title} className="w-20 h-20 object-cover rounded"/>
          <div className="flex-1">
            <div className="font-semibold">{it.title}</div>
            <div>₹{it.price}</div>
          </div>
          <input type="number" min="1" value={it.quantity} onChange={(e)=>dispatch(updateQuantity({ id: it.productId, qty: Number(e.target.value) }))} className="w-20 p-1 border rounded"/>
          <button onClick={()=>dispatch(removeFromCart(it.productId))} className="text-red-500">Remove</button>
        </div>
      ))}

      <div className="mt-4 flex justify-between items-center">
        <div className="text-xl font-bold">Total: ₹{total}</div>
        <Link to="/checkout" className="bg-green-600 text-white px-4 py-2 rounded">Checkout</Link>
      </div>
    </div>
  );
}
