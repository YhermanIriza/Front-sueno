"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "./Sidebar"; // Importamos el nuevo Sidebar
import { getCurrentUser } from "@/lib/auth";
import { Moon } from "lucide-react";

export default function PrivateLayout({ children }) {
  const { user: authUser, isAdmin, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [displayUser, setDisplayUser] = useState(null);

  useEffect(() => {
    const checkAndFetchUser = async () => {
      if (authLoading) {
        return;
      }
      if (!authUser) {
        router.push("/login");
        return;
      }

      try {
        const freshUser = await getCurrentUser();
        if (freshUser) {
          const meta = freshUser.user_metadata || {};
          const name =
            meta.full_name ||
            meta.name ||
            (meta.nombre && meta.apellido
              ? `${meta.nombre} ${meta.apellido}`
              : null) ||
            meta.nombre ||
            freshUser.email?.split("@")[0] ||
            "Usuario";
          setDisplayUser({ ...freshUser, name });
        } else {
          router.push("/login");
        }
      } catch (error) {
        console.error("Error al obtener el usuario para el layout:", error);
        setDisplayUser({ ...authUser, name: "Usuario" });
      }
    };

    checkAndFetchUser();
  }, [authUser, authLoading, router]);

  // Muestra una pantalla de carga mientras se obtienen los datos del usuario
  if (!displayUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Moon className="w-16 h-16 text-sky-400 animate-spin" />
      </div>
    );
  }

  // Si el usuario está autenticado, muestra el layout con el Sidebar
  return (
    <div className="min-h-screen bg-blue-950 text-white">
      <Sidebar user={displayUser} logout={logout} isAdmin={isAdmin} />
      <main className="ml-64"> {/* Margen para dejar espacio al Sidebar */}
        {children}
      </main>
    </div>
  );
}