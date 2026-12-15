import type { ReactNode } from "react";
import { variables } from "../../theme";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
}

export default function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: variables.colors.primary,
        color: variables.colors.white,
        padding: `${variables.spacing.md} ${variables.spacing.xl}`,
        borderRadius: variables.radius.md,
        border: "none",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}