import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  step: 1, // 1: Address, 2: Payment, 3: Review
  shippingAddress: null, // { name, phone, address, city, country }
  paymentMethod: null, // "COD" | "CreditCard" | "Paypal"
  isPlacingOrder: false,
  error: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setStep: (state, action) => {
      state.step = action.payload;
    },
    setShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
    },
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    placeOrderStart: (state) => {
      state.isPlacingOrder = true;
      state.error = null;
    },
    placeOrderSuccess: (state) => {
      state.isPlacingOrder = false;
      state.step = 1;
      state.shippingAddress = null;
      state.paymentMethod = null;
    },
    placeOrderFailure: (state, action) => {
      state.isPlacingOrder = false;
      state.error = action.payload;
    },
  },
});

export const {
  setStep,
  setShippingAddress,
  setPaymentMethod,
  placeOrderStart,
  placeOrderSuccess,
  placeOrderFailure,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
