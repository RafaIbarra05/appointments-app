import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {        
    try {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error);
    
      localStorage.removeItem("user");
    }
  }
}, []);


  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
