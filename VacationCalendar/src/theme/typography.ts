
import { variables } from "./variables";

export const typography = {
  fontFamily: variables.fontFamily.main,

  h1: {
    fontSize: "32px",
    fontWeight: variables.fontWeight.bold,
  },

  h2: {
    fontSize: "24px",
    fontWeight: variables.fontWeight.semibold,
  },

  h3: {
    fontSize: "20px",
    fontWeight: variables.fontWeight.semibold,
  },

  body1: {
    fontSize: "16px",
    fontWeight: variables.fontWeight.regular,
  },

  body2: {
    fontSize: "14px",
    fontWeight: variables.fontWeight.regular,
  },

  button: {
    fontSize: "14px",
    fontWeight: variables.fontWeight.semibold,
    textTransform: "none" as const,
  },
};
