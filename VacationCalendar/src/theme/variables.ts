
export const variables = {
  colors: {
    primary: "#7555D9",
    primaryHover: "#6343C5",
    white: "#FFFFFF",
    black: "#000000",
    danger: "#D64550",
    success: "#279653",
    warning: "#E5A23B",
  },

  fontFamily: {
    main: '"Inter", "Roboto", Arial, sans-serif',
  },

  fontSize: {
    xs: "12px",
    sm: "14px",
    md: "16px",
    lg: "20px",
    xl: "24px",
    xxl: "32px",
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    xxl: "32px",
    xxxl: "48px",
  },

  radius: {
    sm: "6px",
    md: "10px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },

  shadows: {
    sm: "0 2px 8px rgba(0, 0, 0, 0.06)",
    md: "0 8px 24px rgba(0, 0, 0, 0.08)",
    lg: "0 20px 60px rgba(0, 0, 0, 0.12)",
  },
} as const;
