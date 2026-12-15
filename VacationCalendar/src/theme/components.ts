
import type { Components, Theme } from "@mui/material/styles";
import { variables } from "./variables";

export const components: Components<Theme> = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: variables.radius.md,
        padding: "10px 20px",
        minHeight: "44px",
        boxShadow: "none",
        textTransform: "none",
        fontWeight: variables.fontWeight.semibold,

        "&:hover": {
          boxShadow: "none",
        },

        "&.Mui-disabled": {
          opacity: 0.6,
        },
      },

      contained: {
        "&:hover": {
          filter: "brightness(0.95)",
        },
      },
    },
  },

  MuiTextField: {
    defaultProps: {
      fullWidth: true,
      size: "medium",
    },
  },

  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: variables.radius.md,
        backgroundColor: "transparent",
      },
    },
  },

  MuiPaper: {
    styleOverrides: {
      rounded: {
        borderRadius: variables.radius.lg,
      },
    },
  },

  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: variables.radius.lg,
        boxShadow: variables.shadows.md,
      },
    },
  },
};
