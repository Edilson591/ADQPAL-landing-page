import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      background: string;
      primary: string;
      secondary: string;
      textPrimary: string;
      textDescription: string;
      textSecondary: string;
      footerColors: string;
    };
    fonts: {
      primary: string;
      secondary: string;
    };
    sizes: {
      small: string;
      medium: string;
      large: string;
      xl: string;
    };
    breakpoints: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
  }
}
