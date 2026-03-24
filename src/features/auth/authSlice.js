import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null, // { id, name, email }
  token: null, // JWT or session token
  isGuest: true, // default: guest
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isGuest = false;
      state.loading = false;
    },
    loginFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isGuest = true;
    },
    continueAsGuest: (state) => {
      state.user = null;
      state.token = null;
      state.isGuest = true;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  continueAsGuest,
} = authSlice.actions;

export default authSlice.reducer;
