import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // ✅ Login → save token
  const login = (userToken) => {
    localStorage.setItem("token", userToken); // ⭐ important
    setToken(userToken);
  };

  // ✅ Logout → remove token
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
