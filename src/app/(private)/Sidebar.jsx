"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  LayoutDashboard,
  Smartphone,
  BedDouble,
  Coffee,
  Shield,
  LogOut,
  User,
} from "lucide-react";
import { motion } from "framer-motion";

// Componente para cada enlace de navegación
const NavLink = ({ href, icon: Icon, children }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
        isActive
          ? "bg-sky-500/20 text-white"
          : "text-gray-400 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{children}</span>
    </Link>
  );
};

export default function Sidebar({ user, logout, isAdmin }) {
  const pathname = usePathname();
  const isProfileActive = pathname === "/profile";

  const navLinks = [
    { href: "/dashboard", icon: LayoutDashboard, text: "Dashboard" },
    { href: "/control-pantalla", icon: Smartphone, text: "Control de Pantalla" },
    { href: "/desconexion", icon: BedDouble, text: "Rutinas de Noche" },
    { href: "/habitos", icon: Coffee, text: "Hábitos Diurnos" },
  ];

  return (
    <motion.aside
      initial={{ x: -256 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed top-0 left-0 h-full w-64 bg-blue-950/60 backdrop-blur-xl border-r border-white/10 flex flex-col z-40"
    >
      <div className="flex flex-col h-full">
        {/* Logo y Título */}
        <div className="p-6 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-3">
            <Moon className="w-8 h-8 text-sky-400" />
            <span className="text-2xl font-bold text-white">SueñoApp</span>
          </Link>
        </div>

        {/* Perfil de Usuario - AHORA ES CLICKEABLE */}
        <Link 
          href="/profile" 
          className={`p-6 space-y-2 border-b border-white/10 cursor-pointer transition-all hover:bg-white/5 ${
            isProfileActive ? "bg-sky-500/10" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center group-hover:scale-105 transition-transform">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white truncate">{user?.name || "Usuario"}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <span className="text-xs text-sky-400 font-medium hover:text-sky-300 transition-colors">
              Ver perfil →
            </span>
          </div>
        </Link>

        {/* Navegación Principal */}
        <nav className="flex-1 p-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} icon={link.icon}>
              {link.text}
            </NavLink>
          ))}
          {isAdmin && <NavLink href="/admin" icon={Shield}>Panel Admin</NavLink>}
        </nav>

        {/* Botón de Salir */}
        <div className="p-4 mt-auto border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-red-600/80 hover:bg-red-600 text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </motion.aside>
  );
}