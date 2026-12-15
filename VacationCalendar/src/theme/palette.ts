
import { variables } from "./variables";

export const lightPalette = {
  mode: "light" as const,

  primary: {
    main: variables.colors.primary,
    dark: variables.colors.primaryHover,
    contrastText: variables.colors.white,
  },

  secondary: {
    main: "#EEE9FF",
    contrastText: variables.colors.primary,
  },

  error: {
    main: variables.colors.danger,
  },

  success: {
    main: variables.colors.success,
  },

  warning: {
    main: variables.colors.warning,
  },

  background: {
    default: "#F8F7FF",
    paper: "#FFFFFF",
  },

  text: {
    primary: "#29243D",
    secondary: "#858096",
  },

  divider: "#E5E1EF",
};

export const darkPalette = {
  ...lightPalette,

  mode: "dark" as const,

  primary: {
    main: "#9679ED",
    dark: "#8062D5",
    contrastText: "#FFFFFF",
  },

  secondary: {
    main: "#352D4D",
    contrastText: "#C6B6FF",
  },

  background: {
    default: "#191722",
    paper: "#211E2E",
  },

  text: {
    primary: "#F5F2FF",
    secondary: "#AAA4BD",
  },

  divider: "#393448",
};
