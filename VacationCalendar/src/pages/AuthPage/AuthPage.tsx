
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

import AuthForm from "../../features/auth/components/AuthForm";
import AuthTabs, {
  type AuthMode,
} from "../../features/auth/components/AuthTabs";

import type { FormEvent } from "react";

interface AuthPageProps {
  mode: AuthMode;
  email: string;
  password: string;
  loading: boolean;
  error: string;
  message: string;

  onModeChange: (mode: AuthMode) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function AuthPage(props: AuthPageProps) {
  const {
    mode,
    email,
    password,
    loading,
    error,
    message,
    onModeChange,
    onEmailChange,
    onPasswordChange,
    onSubmit,
  } = props;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 440,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
        }}
      >
        <Typography
            component="h1"
            variant="h1"
            sx={{ textAlign: "center" }}
            gutterBottom
        >
            VacationCalendar
        </Typography>

        <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", mb: 2 }}
        >
            Помогаем сравнивать дни отпуска по ТК РФ и другим сервисам
        </Typography>

        <AuthTabs mode={mode} onChange={onModeChange} />

        <Typography variant="h2" sx={{ mb: 1 }}>
          {mode === "login" ? "С возвращением!" : "Создать аккаунт"}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {mode === "login"
            ? "Введите данные для входа в аккаунт"
            : "Заполните данные для регистрации"}
        </Typography>

        {message && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <AuthForm
          mode={mode}
          email={email}
          password={password}
          loading={loading}
          error={error}
          onEmailChange={onEmailChange}
          onPasswordChange={onPasswordChange}
          onSubmit={onSubmit}
        />

        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Button
            variant="text"
            onClick={() =>
              onModeChange(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login"
              ? "Ещё нет аккаунта? Регистрация"
              : "Уже есть аккаунт? Войти"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
