import { createContext } from "react";

export const AuthContext = createContext({
  isAuthenticated: false,
  isAdmin: false,
  setIsAuthenticated: (value: boolean, isAdmin?: boolean) => {},
  logout: () => {},
});