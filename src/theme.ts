import { DefaultTheme } from "styled-components";

// theme.ts
export const theme : DefaultTheme = {
  colors: {
    background: "#ECF6EE",
    primary: "#F9F9F9",
    secondary: "#84B622",
    textPrimary: "#000000",
    textDescription: "#333",
    textSecondary: "#38A973",
    footerColors:"#111827",
  },
  fonts: {
    primary: "'Roboto', sans-serif",
    secondary: "'Lora', serif",
  },
  sizes: {
    small: "0.875rem",
    medium: "1rem",
    large: "1.25rem",
    xl: "2rem",
  },
  breakpoints: {
    xs: "480px",
    sm: "768px",
    md: "1024px",
    lg: "1280px",
    xl: "1440px",
  },
};


export type ThemeType = typeof theme;