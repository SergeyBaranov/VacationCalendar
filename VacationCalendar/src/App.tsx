
import { useEffect, useState, type FormEvent } from "react";
import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
  type User,
} from "./api/auth";
import "./App.css";

type AuthMode = "login" | "register";

function App() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Проверяем авторизацию при открытии приложения
  useEffect(() => {
    getCurrentUser()
      .then((data) => {
        setUser(data.user);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, []);

  // Регистрация или вход
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser(email, password);

        setMessage("Регистрация прошла успешно! Теперь войдите в аккаунт.");
        setMode("login");
        setPassword("");
      } else {
        const data = await loginUser(email, password);

        if (data.user) {
          setUser(data.user);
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
    setError("");
    setLoading(true);

    try {
      await logoutUser();
      setUser(null);
      setEmail("");
      setPassword("");
      setMessage("Вы вышли из аккаунта.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось выйти"
      );
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <main className="page">
        <div className="loading">Загрузка...</div>
      </main>
    );
  }

  // Экран авторизованного пользователя
  if (user) {
    return (
      <main className="page">
        <section className="auth-card welcome-card">

          <h1>Расчет свободных дней отпуска</h1>

          <div className="welcome-icon">✓</div>

          <h2>Добро пожаловать!</h2>

          <p className="description">
            Вы вошли в свой аккаунт.
          </p>

          <div className="user-info">
            <span>Ваш email</span>
            <strong>{user.email}</strong>
          </div>

          <button
            className="submit-button"
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? "Выходим..." : "Выйти из аккаунта"}
          </button>

          {error && <p className="error-message">{error}</p>}
        </section>
      </main>
    );
  }

  // Экран входа и регистрации
  return (
    <main className="page">
      <section className="auth-card">

        <h1>Расчет дней отпуска</h1>
        <p className="description">
          помогаем сравнивать дни отпуска по ТК РФ и другим сервисам
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => {
              setMode("login");
              setError("");
              setMessage("");
            }}
          >
            Вход
          </button>

          <button
            type="button"
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => {
              setMode("register");
              setError("");
              setMessage("");
            }}
          >
            Регистрация
          </button>
        </div>

        <h2>
          {mode === "login" ? "С возвращением!" : "Создать аккаунт"}
        </h2>

        <p className="form-description">
          {mode === "login"
            ? "Введите данные для входа в аккаунт"
            : "Заполните данные для регистрации"}
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="password">Пароль</label>

          <input
            id="password"
            type="password"
            placeholder="Минимум 8 символов"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            required
          />

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message">{message}</p>}

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading
              ? "Подождите..."
              : mode === "login"
                ? "Войти"
                : "Зарегистрироваться"}
          </button>
        </form>

        <p className="switch-text">
          {mode === "login"
            ? "Ещё нет аккаунта?"
            : "Уже есть аккаунт?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
              setMessage("");
            }}
          >
            {mode === "login" ? "Регистрация" : "Войти"}
          </button>
        </p>
      </section>
    </main>
  );
}

export default App;
