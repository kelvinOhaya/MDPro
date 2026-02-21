import {
  Button,
  Grid,
  rgbToHex,
  Typography,
  useMediaQuery,
  type Theme,
} from "@mui/material";
import Hero from "../../svg/Hero";

type MainContentProps = {
  theme: Theme;
};

export const MainContent = ({ theme }: MainContentProps) => {
  return (
    <Grid
      container
      direction={{ xs: "column", md: "row" }}
      position={"absolute"}
      spacing={4}
      top={0}
      left={0}
      width={"100%"}
      height={"100%"}
      justifyContent={{ xs: "center", md: "space-between" }}
      px={{ xs: 0, sm: 5, lg: 20 }}
      alignItems={"center"}
    >
      <Grid
        container
        spacing={0}
        direction={"column"}
        sx={{ width: "fit-content" }}
        alignItems={"center"}
      >
        <Typography sx={{ fontSize: { xs: "80px", md: "132px", xl: "156px" } }}>
          MDPro
        </Typography>
        {useMediaQuery(theme.breakpoints.down("md")) && (
          <Hero
            sx={{ fontSize: 250 }}
            primary={rgbToHex(theme.palette.primary.main)}
            secondary={rgbToHex(theme.palette.primary.dark)}
          />
        )}
        <Typography textAlign={"center"} sx={{ fontSize: "20px" }}>
          Markdown notes saved anywhere
        </Typography>
        <Button
          variant="contained"
          sx={{
            borderRadius: "20px",
            width: "fit-content",
            "&:hover": {
              color: "primary.main",
            },
          }}
        >
          <Typography
            sx={{
              color: "inherit",
              fontSize: "24px",
            }}
          >
            Get Started
          </Typography>
        </Button>
      </Grid>
      {useMediaQuery(theme.breakpoints.up("md")) && (
        <Hero
          sx={{ fontSize: 400 }}
          primary={rgbToHex(theme.palette.primary.main)}
          secondary={rgbToHex(theme.palette.primary.dark)}
        />
      )}
    </Grid>
  );
};
