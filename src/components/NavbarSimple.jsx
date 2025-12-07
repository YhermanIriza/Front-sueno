"use client";
import Link from "next/link";
import { Moon } from "lucide-react";

export default function NavbarSimple() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-purple-950/30 backdrop-blur-md border-b border-purple-800/50">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Moon className="w-7 h-7 text-pink-500" />
          <span className="font-bold text-2xl text-white">SueñoApp</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="px-5 py-2 rounded-md font-medium transition-colors text-purple-200 hover:text-white hover:bg-white/10"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/register"
            className="px-5 py-2 rounded-md font-semibold transition-colors text-white bg-pink-600 hover:bg-pink-700"
          >
            Registrarse
          </Link>
        </div>
      </nav>
    </header>
  );
}


