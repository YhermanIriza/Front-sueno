"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LayoutDashboard, LogOut, User, Shield } from "lucide-react";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav className="bg-slate-900/50 backdrop-blur-lg text-white p-4 sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo o Nombre de la App */}
        <Link href="/dashboard" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
          SueñoApp
        </Link>

        {/* Menú de Usuario */}
        <div className="flex items-center gap-6">
          {/* Enlace condicional para Admin */}
          {isAdmin && (
            <Link href="/admin" className="flex items-center gap-2 text-sm hover:text-purple-300 transition-colors">
              <Shield className="w-4 h-4" />
              Panel Admin
            </Link>
          )}

          <Link href="/dashboard" className="flex items-center gap-2 text-sm hover:text-purple-300 transition-colors">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300 hidden md:block">
              {user?.email || "Usuario"}
            </span>
            <button
              onClick={logout}
              className="bg-red-600/80 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}