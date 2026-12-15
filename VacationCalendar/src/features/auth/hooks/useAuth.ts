
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
  type User,
} from "../../../api/auth";

import type { AuthMode } from "../components/AuthTabs";

export default function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<AuthMode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Проверяем авторизацию при загрузке приложения
  useEffect(() => {
    getCurrentUser()
      .then((response) => {
        setUser(response.user);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, []);

  // Переключение между входом и регистрацией
  const handleModeChange = (newMode: AuthMode) => {
    setMode(newMode);
    setError("");
    setMessage("");
  };

  // Вход или регистрация
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser(email, password);

        setMessage("Регистрация прошла успешно. Теперь войдите в аккаунт.");
        setMode("login");
        setPassword("");
      } else {
        const response = await loginUser(email, password);

        if (response.user) {
          setUser(response.user);
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Произошла ошибка"
      );
    } finally {
      setLoading(false);
    }
  };

  // Выход из аккаунта
  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      setEmail("");
      setPassword("");
      setMessage("Вы вышли из аккаунта");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось выйти из аккаунта"
      );
    }
  };

  return {
    user,
    mode,
    email,
    password,
    error,
    message,
    loading,
    checkingAuth,

    setEmail,
    setPassword,
    handleModeChange,
    handleSubmit,
    handleLogout,
  };
}
