import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const SESSION_DURATION_MS = 60 * 60 * 1000;
  const [turnoActualizado, setTurnoActualizado] = useState(false)
   const [loading, setLoading] = useState(true);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {        
    try {
      const userData = JSON.parse(storedUser);
      const now = Date.now();
  if (!userData.expiresAt || userData.expiresAt < now) {
          logout();
      } else {
          setUser(userData);
          setIsAuthenticated(true);
          const remainingTime = userData.expiresAt - now;
          setTimeout(logout, remainingTime);
       }
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error);
    
      localStorage.removeItem("user");
    }
  }
  setLoading(false);
}, []);


  const login = (userData) => {
    const expiresAt = Date.now() + SESSION_DURATION_MS;
    
    const userWithExpiry = {
      ...userData,
      expiresAt, 
    };

    setUser(userWithExpiry);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userWithExpiry));
     setTimeout(logout, SESSION_DURATION_MS);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, turnoActualizado, setTurnoActualizado, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
