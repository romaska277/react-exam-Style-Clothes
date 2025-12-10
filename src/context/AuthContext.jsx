import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const ADMIN_EMAIL = "titirencoroma@gmail.com";

  const register = (email, password) => {
    const isAdmin = email === ADMIN_EMAIL;
    setUser({ email, isAdmin });
};

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};