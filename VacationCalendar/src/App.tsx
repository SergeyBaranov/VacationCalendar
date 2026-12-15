import AuthPage from "./pages/AuthPage/AuthPage";
import HomePage from "./pages/HomePage/HomePage";

import useAuth from "./features/auth/hooks/useAuth";

function App() {
  const {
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
  } = useAuth();

  if (checkingAuth) {
    return <div>Загрузка...</div>;
  }

  if (user) {
    return <HomePage />;
  }

  return (
    <AuthPage
      mode={mode}
      email={email}
      password={password}
      loading={loading}
      error={error}
      message={message}
      onModeChange={handleModeChange}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onSubmit={handleSubmit}
    />
  );
}

export default App;