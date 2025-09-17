import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";


export default function ProductCard({ p }){
  const dispatch = useDispatch();
  return (
    <div className="bg-white p-4 rounded shadow">
      <img src={p.thumbnail} alt={p.title} className="w-full h-44 object-cover mb-3 rounded"/>
      <h3 className="font-semibold">{p.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
      <div className="flex items-center justify-between mt-3">
        <div className="text-lg font-bold">₹{p.price}</div>
        <button onClick={()=>dispatch(addToCart(p))} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
      </div>
    </div>
  );
}
