import "@mui/material";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    dashed: true;
    background: true;
  }
}

declare module "@mui/material/styles" {
  interface Palette {
    background: Palette["primary"];
  }
  interface PaletteOptions {
    background?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: true;
    sm: true;
    md: true;
    lg: true;
    xl: true;
    homeTextSmall: true;
  }
}
