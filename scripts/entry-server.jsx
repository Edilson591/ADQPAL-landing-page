import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ServerStyleSheet, ThemeProvider } from "styled-components";
import App from "../src/App";
import { ScrollProvider } from "../src/context/contextScroll/ScrollContext";
import { GlobalStyle } from "../src/styles";
import { theme } from "../src/theme";
export { getSeo } from "../src/components/Seo";

export function render(path) {
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(sheet.collectStyles(
      <StrictMode>
        <ScrollProvider>
          <ThemeProvider theme={theme}>
            <StaticRouter location={path}>
              <GlobalStyle />
              <App />
            </StaticRouter>
          </ThemeProvider>
        </ScrollProvider>
      </StrictMode>
    ));
    return { html, styles: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
