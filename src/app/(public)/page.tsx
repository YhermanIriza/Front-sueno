"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, BarChart, Sparkles } from "lucide-react";

// ✨ 1. Mover la constante fuera del componente para evitar que se recree.
const features = [
  { icon: BarChart, title: "Control de Pantallas", description: "Mide y limita el tiempo que pasas en dispositivos antes de dormir.", color: "text-cyan-400" },
  { icon: Sparkles, title: "Rutinas de Desconexión", description: "Crea hábitos relajantes que preparen tu mente para el descanso.", color: "text-pink-400" },
  { icon: ShieldCheck, title: "Hábitos Saludables", description: "Adopta prácticas diurnas que impactan positivamente en tu noche.", color: "text-lime-400" },
];

export default function Welcome() {
  return (
    <main className="flex flex-col bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 text-white">
      {/* 🔹 Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Recupera tus noches, <br />
          <span className="text-pink-500">conquista tus días.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-purple-200/80 text-lg md:text-xl max-w-2xl mt-6 mb-10 leading-relaxed"
        >
          SleepTech te ayuda a entender y mejorar tu higiene del sueño para que
          despiertes con más energía y vitalidad.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/register"
              className="px-10 py-4 bg-pink-600 text-white rounded-lg font-semibold shadow-lg hover:bg-pink-700 transition-all duration-300 text-lg"
            >
              Comienza gratis
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/login"
              className="px-10 py-4 text-purple-200 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Ya tengo una cuenta
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 🔹 Features Section */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-purple-100 mb-16"
          >
            Herramientas para un Descanso Reparador
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/5 p-8 rounded-2xl border border-purple-800/60 shadow-lg backdrop-blur-sm"
              >
                <feature.icon className={`w-12 h-12 ${feature.color} mx-auto mb-4`} />
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-purple-200/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Final CTA Section */}
      <section className="py-28 text-center">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Zap className="w-16 h-16 text-pink-500 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-purple-100 mb-5">
              Recupera tu energía y mejora tus días
            </h2>
            <p className="text-purple-200/80 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Un buen descanso es la clave para una vida productiva y feliz.
              Empieza a construir mejores noches hoy mismo.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/register"
                className="px-10 py-4 bg-pink-600 text-white rounded-lg font-semibold shadow-lg hover:bg-pink-700 transition-all duration-300 text-lg"
              >
                Crear mi cuenta gratis
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 text-center text-purple-300/60 text-sm border-t border-purple-800/50 bg-black/20">
        © {new Date().getFullYear()} SleepTech &mdash; Todos los derechos reservados.
      </footer>
    </main>
  );
}
