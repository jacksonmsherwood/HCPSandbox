/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

// MUI theme augmentation for custom palette colors
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypeAction {
    softBg: string;
    softBgHover: string;
    softBorder: string;
    softBorderHover: string;
  }

  interface Palette {
    gradient: {
      start: string;
      end: string;
    };
  }

  interface PaletteOptions {
    gradient?: {
      start: string;
      end: string;
    };
  }
}
