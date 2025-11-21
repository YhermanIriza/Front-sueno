"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NavbarSimple() {
  const router = useRouter();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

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

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 transition-all duration-500 z-50
        bg-sky-800/85 backdrop-blur-md border border-sky-700/40 rounded-full shadow-2xl
        px-10 py-3 flex justify-between items-center w-[90%] max-w-6xl
        ${showNavbar ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-16"}`}
    >
      <h1
        onClick={() => router.push("/")}
        className="text-xl md:text-2xl font-bold text-white cursor-pointer select-none hover:text-sky-200 transition"
      >
        Sleep<span className="text-sky-300">Tech 💤</span>
      </h1>
    </nav>
  );
}

