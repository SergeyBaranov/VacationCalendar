
import type { FormEvent } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";

interface AuthFormProps {
  mode: "login" | "register";
  email: string;
  password: string;
  loading: boolean;
  error: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function AuthForm({
  mode,
  email,
  password,
  loading,
  error,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AuthFormProps) {
  return (
    <Box component="form" onSubmit={onSubmit}>
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        fullWidth
        required
        autoComplete="email"
        sx={{ mb: 2 }}
      />

      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
        fullWidth
        required
        autoComplete={
          mode === "login" ? "current-password" : "new-password"
        }
        slotProps={{
          htmlInput: { minLength: 8 },
        }}
        sx={{ mb: 2 }}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={loading}
      >
        {loading
          ? "Подождите..."
          : mode === "login"
            ? "Войти"
            : "Зарегистрироваться"}
      </Button>
    </Box>
  );
}
