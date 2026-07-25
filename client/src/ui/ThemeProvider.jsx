// import { useSelector } from "react-redux";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { themes } from "../data/theme";
const ThemeProvider = ({ children }) => {
  // const theme = useSelector((state) => state.theme);

  return (
    <StyledThemeProvider theme={themes[0]}>{children}</StyledThemeProvider>
  );
};

export default ThemeProvider;
