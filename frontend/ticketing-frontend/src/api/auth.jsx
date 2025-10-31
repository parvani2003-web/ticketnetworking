import { createContext, useContext, useState, useEffect } from "react";
import api from "./axiosInstance";

// 🔹 Create a global Auth Context
const AuthContext = createContext(null);

// 🔹 Provider that wraps the app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // ✅ Login — save user + token
  const login = (userData, token) => {
    const fullUser = { ...userData, token };
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(fullUser));
    setUser(fullUser);
  };

  // ✅ Logout — clear everything
  const logout = () => {
    clearToken();
    setUser(null);
  };

  // ✅ Rehydrate session on page refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook to use Auth easily
export const useAuth = () => useContext(AuthContext);

// ✅ Get user role anywhere
export const getUserRole = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user).role : null;
  } catch {
    return null;
  }
};

// ✅ Clear all stored credentials
export const clearToken = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ✅ Login API call for FastAPI OAuth2
export const loginUser = async (email, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const response = await api.post("/auth/login", formData, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    return response.data; // { access_token, token_type, user }
  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
    throw error;
  }
};
