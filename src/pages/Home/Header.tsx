import { AppBar, Grid, Typography } from "@mui/material";
import { HexColorPicker } from "react-colorful";

type HeaderProps = {
  primaryColor: string;
  setPrimaryColor: React.Dispatch<React.SetStateAction<string>>;
};

export const Header = ({ primaryColor, setPrimaryColor }: HeaderProps) => {
  const colorPickerSize = 100;
  return (
    <AppBar position="relative">
      <Grid
        container
        direction="row"
        width={"100%"}
        alignItems={"center"}
        justifyContent={"space-between"}
        px={"20px"}
      >
        <Typography sx={{ color: "primary.contrastText" }} variant="h2">
          MDPro
        </Typography>
        {/* <HexColorPicker
          style={{ width: colorPickerSize, height: colorPickerSize }}
          color={primaryColor}
          onChange={(color) => setPrimaryColor(color)}
        /> */}
      </Grid>
    </AppBar>
  );
};
