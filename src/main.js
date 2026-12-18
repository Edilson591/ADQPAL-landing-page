import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { GlobalStyle } from "./styles";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";
import { ScrollProvider } from "./context/contextScroll/ScrollContext";
import { registerWebMcp } from "./webmcp";
const root = document.getElementById("root");
const app = (_jsx(StrictMode, { children: _jsx(ScrollProvider, { children: _jsx(ThemeProvider, { theme: theme, children: _jsxs(BrowserRouter, { children: [_jsx(GlobalStyle, {}), _jsx(App, {})] }) }) }) }));
if (root.hasChildNodes())
    hydrateRoot(root, app);
else
    createRoot(root).render(app);
registerWebMcp();
