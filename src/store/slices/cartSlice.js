import { createSlice } from "@reduxjs/toolkit";

const persisted = JSON.parse(localStorage.getItem("cart") || "[]");

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: persisted, totalQuantity: persisted.reduce((s,i)=>s+i.quantity,0) },
  reducers: {
    addToCart: (state, action) => {
      const prod = action.payload;
      const existing = state.items.find(i => i.productId === prod.id);
      if (existing) existing.quantity += 1;
      else state.items.push({
        productId: prod.id,
        title: prod.title,
        price: prod.price,
        thumbnail: prod.thumbnail,
        quantity: 1
      });
      state.totalQuantity = state.items.reduce((s,i)=>s+i.quantity,0);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(i => i.productId !== id);
      state.totalQuantity = state.items.reduce((s,i)=>s+i.quantity,0);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { id, qty } = action.payload;
      const it = state.items.find(i => i.productId === id);
      if (it) it.quantity = qty;
      state.items = state.items.filter(i => i.quantity > 0);
      state.totalQuantity = state.items.reduce((s,i)=>s+i.quantity,0);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = []; state.totalQuantity = 0;
      localStorage.removeItem("cart");
    }
  }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
