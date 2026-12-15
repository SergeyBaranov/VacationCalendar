
const API_URL = "http://localhost:5000/api/auth";

export interface User {
  id: number;
  email: string;
  created_at?: string;
}

interface AuthResponse {
  message: string;
  user?: User;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Произошла ошибка");
  }

  return data as T;
}

// Регистрация
export const registerUser = (
  email: string,
  password: string
) => {
  return request<AuthResponse>("/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

// Вход
export const loginUser = (
  email: string,
  password: string
) => {
  return request<AuthResponse>("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

// Получение текущего пользователя
export const getCurrentUser = () => {
  return request<{ user: User }>("/me", {
    method: "GET",
  });
};

// Выход
export const logoutUser = () => {
  return request<AuthResponse>("/logout", {
    method: "POST",
  });
};
