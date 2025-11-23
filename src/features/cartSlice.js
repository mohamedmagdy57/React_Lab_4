import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: {} };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      if (state.items[p.id]) {
        state.items[p.id].qty++;
      } else {
        state.items[p.id] = {
          id: p.id,
          title: p.title,
          price: p.price,
          thumbnail: p.thumbnail,
          qty: 1,
        };
      }
    },
    removeFromCart(state, action) {
      delete state.items[action.payload];
    },
    increaseQty(state, action) {
      state.items[action.payload].qty++;
    },
    decreaseQty(state, action) {
      state.items[action.payload].qty--;
      if (state.items[action.payload].qty <= 0)
        delete state.items[action.payload];
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => Object.values(state.cart.items);

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((a, c) => a + c.qty, 0);

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((a, c) => a + c.qty * c.price, 0);

export default cartSlice.reducer;
