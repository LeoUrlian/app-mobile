import { AuthContextData } from '@/types';
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext<AuthContextData | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(false);

  async function login() {
    // Simular delay de chamada API
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsAuthenticated(true);
  }

  async function logout() {
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
