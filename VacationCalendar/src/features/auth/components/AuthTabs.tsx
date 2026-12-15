
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

export type AuthMode = "login" | "register";

interface AuthTabsProps {
  mode: AuthMode;
  onChange: (mode: AuthMode) => void;
}

export default function AuthTabs({
  mode,
  onChange,
}: AuthTabsProps) {
  return (
    <Tabs
      value={mode}
      onChange={(_, value: AuthMode) => onChange(value)}
      variant="fullWidth"
      sx={{ mb: 3 }}
    >
      <Tab label="Вход" value="login" />
      <Tab label="Регистрация" value="register" />
    </Tabs>
  );
}
