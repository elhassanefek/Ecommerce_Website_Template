import { createSlice } from "@reduxjs/toolkit";
import { themes } from "../../data/theme";
const initialState = {
  theme: themes[0],
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload; // entire theme object from backend
    },
    updateThemeColors: (state, action) => {
      state.theme.colors = { ...state.theme.colors, ...action.payload };
    },
    updateThemeFonts: (state, action) => {
      state.theme.fonts = { ...state.theme.fonts, ...action.payload };
    },
  },
});

export const { setTheme, updateThemeColors, updateThemeFonts } =
  themeSlice.actions;

export default themeSlice.reducer;
