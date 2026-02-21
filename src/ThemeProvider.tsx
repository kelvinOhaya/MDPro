import { createTheme, lighten, darken } from "@mui/material";

const handleBgColor = (mainColor: string, bgColor: string) =>
  parseInt(mainColor[1]) <= 3 ? "#F2F2F2" : bgColor;

//Custom Contrasting Function
//Returns contrasted version of the text based on light value
const customContrast = (mainColor: string, factor: number) =>
  parseInt(mainColor[1], 16) <= 4
    ? lighten(mainColor, factor)
    : darken(mainColor, factor);

const createAppTheme = (primaryColor: string) => {
  let theme = createTheme({
    palette: {
      primary: {
        main: primaryColor,
        contrastText: customContrast(primaryColor, 0.5),
        dark: customContrast(primaryColor, 0.67),
      },
    },
    typography: {
      fontFamily: "system-ui",
    },
    components: {
      MuiTypography: {
        defaultProps: {
          color: "primary",
        },
      },
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 514,
        md: 945,
        lg: 1200,
        xl: 1536,
        homeTextSmall: 514,
      },
    },
  });

  theme = createTheme(theme, {
    palette: {
      background: theme.palette.augmentColor({
        color: { main: handleBgColor(primaryColor, "#141414") },
        name: "background",
      }),
    },
  });

  return theme;
};

export default createAppTheme;
