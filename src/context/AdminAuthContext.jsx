import React, { createContext, useContext, useState, useEffect } from "react";
import { STORAGE_KEYS } from "../../utils/constants";

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.ADMIN_TOKEN);
    if (token) setIsLoggedIn(true);
  }, []);

  const login = (token) => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_TOKEN, token);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
    setIsLoggedIn(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
