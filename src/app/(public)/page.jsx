"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Welcome() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-sky-950 via-indigo-900 to-blue-800 text-white pt-32">
      <section className="flex flex-col justify-center items-center flex-grow text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-sky-200 mb-6"
        >
          Bienvenido a <span className="text-sky-400">SleepTech</span> 💤
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sky-100/90 text-lg max-w-2xl mb-10 leading-relaxed"
        >
          Tu asistente inteligente para mejorar la calidad del sueño.  
          Analiza, aprende y descansa mejor cada día.
        </motion.p>

        <div className="flex gap-6">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/login"
              className="px-8 py-3 bg-sky-500 text-white rounded-lg font-semibold shadow-md hover:bg-sky-600 hover:shadow-lg transition-all duration-300"
            >
              Iniciar sesión
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/register"
              className="px-8 py-3 bg-white/10 border border-sky-400 text-sky-100 rounded-lg font-semibold shadow-md hover:bg-sky-800 hover:text-white hover:shadow-lg transition-all duration-300"
            >
              Registrarse
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="py-6 text-center text-sky-200 text-sm border-t border-sky-700/50 bg-sky-900/40 backdrop-blur-md">
        © {new Date().getFullYear()} SleepTech — Todos los derechos reservados.
      </footer>
    </main>
  );
}
