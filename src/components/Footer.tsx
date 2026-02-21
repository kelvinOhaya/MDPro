import { GitHub, LinkedIn } from "@mui/icons-material";
import { Grid, Typography, Link, Button, Box } from "@mui/material";
const iconSize = 40;
const linkedInUrl = "https://www.linkedin.com/in/kelvin-ohaya/";
const githubUrl = "https://github.com/kelvinOhaya";

type LinkButtonProps = {
  href: string;
  buttonName: string;
};
//Shorthand for making the LinkedIn and GitHub button
//button name options: "linkedIn", "github"
const LinkButton = ({ buttonName, href }: LinkButtonProps) => {
  return (
    <Link href={href} m={0} target={"_blank"}>
      <Button sx={{ padding: "0", maxWidth: iconSize, minWidth: iconSize }}>
        {buttonName === "linkedIn" ? (
          <GitHub
            sx={{
              color: "primary.contrastText",
              width: iconSize,
              height: iconSize,
            }}
          />
        ) : (
          <LinkedIn
            sx={{
              color: "primary.contrastText",
              width: iconSize,
              height: iconSize,
            }}
          />
        )}
      </Button>
    </Link>
  );
};

//footer of a website
export const Footer = () => {
  return (
    <Grid
      container
      position={"absolute"}
      bottom={0}
      left={0}
      direction="row"
      justifyContent={"space-between"}
      alignContent={"center"}
      size={2}
      p={2}
      width={"100%"}
      sx={{ backgroundColor: "primary.main" }}
    >
      <Box display={"flex"} alignItems={"center"} justifyContent={"center"}>
        <Typography
          sx={{
            color: "primary.contrastText",
            fontSize: { homeTextSmall: "16px", sm: "24px" },
          }}
          align={"center"}
        >
          Developed by Kelvin Ohaya
        </Typography>
      </Box>
      <Grid container direction={"row"} alignItems={"center"} spacing={1}>
        <LinkButton href={linkedInUrl} buttonName={"linkedIn"} />
        <LinkButton href={githubUrl} buttonName={"github"} />
      </Grid>
    </Grid>
  );
};
