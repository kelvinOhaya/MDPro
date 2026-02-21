import { CssBaseline, ThemeProvider } from "@mui/material";
import createAppTheme from "../../ThemeProvider";
import { useState } from "react";
import { Footer } from "../../components/Footer";
import { MainContent } from "./MainContent";
import { Header } from "./Header";
import { Background } from "../../components/Background";

export const Home = () => {
  const [primaryColor, setPrimaryColor] = useState("#000");
  const theme = createAppTheme(primaryColor);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Background color={theme.palette.primary.contrastText} />
      <Header primaryColor={primaryColor} setPrimaryColor={setPrimaryColor} />
      <MainContent theme={theme} />
      <Footer />
    </ThemeProvider>
  );
};
