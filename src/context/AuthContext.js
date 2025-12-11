"use client";

import { createContext, useState, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper para setear cookies
  const setCookie = (name, value, days = 7) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    // ✅ IMPORTANTE: Asegurarse de que funcione en localhost
    document.cookie = `${name}=${value}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;
    console.log(`🍪 Cookie '${name}' guardada`);
  };

  // Helper para borrar cookies
  const deleteCookie = (name) => {
    document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Lax`;
    console.log(`🗑️ Cookie '${name}' eliminada`);
  };

  // Cargar sesión inicial desde localStorage
  useEffect(() => {
    console.log("🔄 AuthContext: Cargando sesión inicial...");
    const loadSession = () => {
      const token = localStorage.getItem("access_token");
      const role = localStorage.getItem("user_role");
      const email = localStorage.getItem("user_email");
      
      console.log("📦 Datos en localStorage:", { token: !!token, role, email });
      
      if (token) {
        setUser({ token, role, email });
        // ✅ IMPORTANTE: También restaurar la cookie al cargar
        setCookie("access_token", token, 7);
        console.log("✅ Sesión cargada correctamente");
      } else {
        console.log("⚠️ No hay sesión guardada");
      }
      
      setLoading(false);
    };

    loadSession();
  }, []);

  // LOGIN
  const login = (token, role, email = null) => {
    console.log("🔐 LOGIN llamado con:", { token: !!token, role, email });
    
    // Guardar en localStorage
    localStorage.setItem("access_token", token);
    localStorage.setItem("user_role", role);
    if (email) {
      localStorage.setItem("user_email", email);
    }
    
    // ✅ Guardar en cookies ANTES de actualizar el estado
    setCookie("access_token", token, 7);
    
    console.log("💾 Datos guardados en localStorage y cookies");
    
    // Actualizar estado
    setUser({ token, role, email });
    
    console.log("✅ Estado actualizado, redirigiendo a /dashboard...");
    
    // ✅ IMPORTANTE: Pequeño delay para asegurar que todo se guarde
    setTimeout(() => {
      router.push("/dashboard");
      console.log("🚀 router.push ejecutado");
    }, 100);
  };

  // LOGOUT
  const logout = () => {
    console.log("🚪 LOGOUT llamado");
    
    // Limpiar localStorage
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_email");
    
    // Limpiar cookies
    deleteCookie("access_token");
    
    setUser(null);
    router.push("/login");
  };

  // Función helper para obtener el token
  const getToken = () => {
    return localStorage.getItem("access_token");
  };

  // Función helper para verificar si es admin
  const isAdmin = user?.role === "admin";

  console.log("🔍 AuthContext - Estado actual:", { user: !!user, loading, isAdmin });

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, getToken, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};