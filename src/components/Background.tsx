import { Box } from "@mui/material";

type BackgroundProps = {
  color: string;
};
export const Background = ({ color }: BackgroundProps) => {
  return (
    <Box
      position="absolute"
      bgcolor={color}
      width={"100%"}
      height={"100%"}
    ></Box>
  );
};
