import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import api from "../api/api";
import { clearCart } from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout(){
  const { items } = useSelector(s => s.cart);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const total = items.reduce((s,i)=>s+i.price*i.quantity,0);

  const submit = async (e)=> {
    e.preventDefault();
    try {
      const res = await api.post("/api/orders", { items, total, user: { name, email }});
      dispatch(clearCart());
      alert("Order placed!");
      navigate("/");
    } catch (err) {
      alert("Order failed: " + err.message);
    }
  };

  if (!items.length) return <div>Your cart is empty</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4">Checkout</h2>
      <div>
        {items.map(it => (
          <div key={it.productId} className="flex justify-between border-b py-2">
            <div>{it.title} x {it.quantity}</div>
            <div>₹{it.price * it.quantity}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-lg">Total: ₹{total}</div>

      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="border px-3 py-2 rounded" />
        <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" className="border px-3 py-2 rounded" />
        <button className="bg-blue-600 text-white py-2 rounded">Place Order</button>
      </form>
    </div>
  );
}
