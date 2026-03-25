import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { productId, name, price, qty }
  totalQuantity: 0,
  totalPrice: 0,
};

// helper to recalc totals
const recalcTotals = (state) => {
  state.totalQuantity = state.items.reduce((acc, item) => acc + item.qty, 0);
  state.totalPrice = state.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  // optional: round to 2 decimals
  state.totalPrice = Math.round(state.totalPrice * 100) / 100;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        existing.qty += item.qty;
      } else {
        state.items.push({ ...item });
      }
      recalcTotals(state);
    },

    // increment item by 1
    incrementItem: (state, action) => {
      const productId = action.payload;
      const existing = state.items.find((i) => i.id === productId);
      if (existing) {
        existing.qty += 1;
      }
      recalcTotals(state);
    },

    // decrement item by 1 (and remove if qty hits 0)
    decrementItem: (state, action) => {
      const productId = action.payload;
      const existing = state.items.find((i) => i.id === productId);
      if (existing) {
        existing.qty -= 1;
        if (existing.qty <= 0) {
          state.items = state.items.filter((i) => i.id !== productId);
        }
      }
      recalcTotals(state);
    },

    removeItem: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((i) => i.id !== productId);
      recalcTotals(state);
    },

    updateQuantity: (state, action) => {
      const { productId, qty } = action.payload;
      const existing = state.items.find((i) => i.productId === productId);
      if (existing && qty > 0) {
        existing.qty = qty;
      }
      recalcTotals(state);
    },

    clearCart: (state) => {
      state.items = [];
      recalcTotals(state);
    },
  },
});

export const {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
