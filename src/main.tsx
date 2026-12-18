import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import {  GlobalStyle } from "./styles";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";
import { ScrollProvider } from "./context/contextScroll/ScrollContext";
import { registerWebMcp } from "./webmcp";

const root = document.getElementById("root")!;
const app = (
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

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

registerWebMcp();
