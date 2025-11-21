"use client"; 
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Menu, User, LogOut } from "lucide-react";
import { getCurrentUser, logoutUser } from "../lib/auth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const user = getCurrentUser();

  // ✅ Modificado: ahora te lleva al inicio ("/")
  const handleLogout = () => {
    logoutUser();
    router.push("/"); // redirige a la página principal
  };

  // 🔹 Mostrar / ocultar el navbar al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) setShowNavbar(false);
      else setShowNavbar(true);
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isActive = (path) => pathname === path;
  const isHome = pathname === "/"; // 🔹 Detecta si estás en la página principal

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 transition-all duration-500 z-50
        bg-white/15 backdrop-blur-md border border-white/20 rounded-full shadow-2xl
        px-6 py-3 flex items-center justify-between gap-6 w-[90%] max-w-6xl
        ${showNavbar ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-16"}`}
    >
      {/* 🔹 Logo (lleva al dashboard o al inicio) */}
      <div
        onClick={() => router.push("/dashboard")}
        className="cursor-pointer select-none flex items-center gap-3"
        aria-hidden
      >
        <h1 className="text-lg md:text-xl font-bold text-white">
          Sleep<span className="text-sky-200">Tech 💤</span>
        </h1>
      </div>

      {/* 🔹 Si NO estás en la página principal, muestra los botones y menú */}
      {!isHome && (
        <>
          {/* 🔹 Enlaces principales */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => router.push("/nosotros")}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 transform ${
                isActive("/nosotros")
                  ? "bg-yellow-400 text-slate-900 shadow-lg scale-105"
                  : "text-white hover:bg-yellow-400/90 hover:text-slate-900"
              }`}
            >
              Nosotros
            </button>

            <button
              onClick={() => router.push("/sobre")}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 transform ${
                isActive("/sobre")
                  ? "bg-yellow-400 text-slate-900 shadow-lg scale-105"
                  : "text-white hover:bg-yellow-400/90 hover:text-slate-900"
              }`}
            >
              Sobre SleepTech
            </button>
          </div>

          {/* 🔹 Icono menú (3 rayas) */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6 text-white" />
            </button>

            {/* 🔹 Menú desplegable (solo Perfil y Cerrar sesión) */}
            {menuOpen && (
              <div className="absolute right-0 mt-3 bg-white text-gray-800 rounded-2xl shadow-xl w-52 border border-gray-100 overflow-hidden animate-fadeIn">
                {user ? (
                  <>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        router.push("/profile");
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-sky-50 flex items-center gap-3"
                    >
                      <User className="w-5 h-5 text-sky-500" /> Perfil
                    </button>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        handleLogout(); // ✅ ahora te envía al inicio
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-red-50 flex items-center gap-3"
                    >
                      <LogOut className="w-5 h-5 text-red-500" /> Cerrar sesión
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      router.push("/login");
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-sky-50"
                  >
                    Iniciar sesión
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </nav>
  );
}
