"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "./Sidebar";
import { Moon } from "lucide-react";

export default function PrivateLayout({ children }) {
  const { user: authUser, isAdmin, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [displayUser, setDisplayUser] = useState(null);

  console.log('🔶 PRIVATE LAYOUT - Renderizado');
  console.log('🔶 authUser:', authUser);
  console.log('🔶 authLoading:', authLoading);

  useEffect(() => {
    console.log('🟠 PRIVATE LAYOUT - useEffect ejecutado');
    console.log('🟠 authLoading:', authLoading);
    console.log('🟠 authUser:', authUser);

    // Esperamos a que termine de cargar
    if (authLoading) {
      console.log('🟠 Todavía cargando AuthContext...');
      return;
    }

    // Validamos si hay usuario
    if (!authUser) {
      console.log('❌ No hay usuario, redirigiendo a login');
      router.push("/login");
      return;
    }

    console.log('✅ Usuario autenticado, configurando displayUser');

    // Configurar displayUser desde authUser
    const name = authUser.email?.split("@")[0] || "Usuario";
    setDisplayUser({ 
      email: authUser.email,
      name: name,
      role: authUser.role 
    });
    
    console.log('✅ DisplayUser configurado:', { email: authUser.email, name, role: authUser.role });
  }, [authUser, authLoading, router]);

  // Mostramos loading mientras carga
  if (authLoading || !displayUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <div className="text-center">
          <Moon className="w-16 h-16 text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-950 text-white">
      <Sidebar user={displayUser} logout={logout} isAdmin={isAdmin} />
      <main className="ml-64">
        {children}
      </main>
    </div>
  );
}