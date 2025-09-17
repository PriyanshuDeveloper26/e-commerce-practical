import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar(){
  const count = useSelector(s => s.cart.totalQuantity);
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">MyStore</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:underline">Shop</Link>
          <Link to="/cart" className="relative">
            Cart
            <span className="ml-2 inline-block bg-red-500 text-white text-xs px-2 rounded-full">{count}</span>
          </Link>
          <Link to="/login" className="text-sm bg-blue-500 text-white px-3 py-1 rounded">Login</Link>
        </div>
      </div>
    </nav>
  );
}
