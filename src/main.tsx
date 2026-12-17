import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import {  GlobalStyle } from "./styles";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";
import { ScrollProvider } from "./context/contextScroll/ScrollContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ScrollProvider>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
            <GlobalStyle />
            <App />
        </BrowserRouter>
      </ThemeProvider>
    </ScrollProvider>
  </StrictMode>
);
