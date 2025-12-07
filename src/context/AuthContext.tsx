"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

// 1. Definir los tipos para el contexto y el usuario
interface User {
  token: string;
  role: 'admin' | 'usuario' | string; // Sé específico con los roles si es posible
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (token: string, role: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Para evitar parpadeos al cargar
  const router = useRouter();

  useEffect(() => {
    // Al cargar la app, revisa si hay un token en localStorage
    const token = localStorage.getItem('access_token');
    const role = localStorage.getItem('user_role');

    if (token) {
      // Aquí podrías validar el token contra el endpoint /api/me
      // Por simplicidad, asumimos que si hay token, es válido.
      setUser({ token, role });
    }
    setLoading(false);
  }, []);

  const login = (token: string, role: string) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_role', role);
    setUser({ token, role });
    router.push('/dashboard'); // Redirige al dashboard después del login
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    setUser(null);
    router.push('/login'); // Redirige al login después del logout
  };

  const authValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) { // 2. Una comprobación más robusta
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};