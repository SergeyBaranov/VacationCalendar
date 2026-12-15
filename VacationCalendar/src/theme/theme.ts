import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#7555D9",
    },
    secondary: {
      main: "#EEE9FF",
    },
    background: {
      default: "#F8F7FF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#29243D",
      secondary: "#858096",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "Inter, Arial, sans-serif",
  },
});