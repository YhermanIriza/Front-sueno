"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Coffee, Dumbbell, Droplets, Sun, Heart, Smile } from "lucide-react";

export default function HabitosDiurnosPage() {
  const router = useRouter();
  const [completed, setCompleted] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const habitos = [
    { id: 1, icon: <Dumbbell className="w-6 h-6 text-emerald-400" />, text: "Realizar al menos 30 minutos de actividad física ligera" },
    { id: 2, icon: <Droplets className="w-6 h-6 text-sky-400" />, text: "Beber mínimo 8 vasos de agua durante el día" },
    { id: 3, icon: <Sun className="w-6 h-6 text-yellow-400" />, text: "Exponerse al sol 15 minutos para regular la melatonina" },
    { id: 4, icon: <Coffee className="w-6 h-6 text-amber-400" />, text: "Evitar cafeína después de las 5:00 p.m." },
    { id: 5, icon: <Heart className="w-6 h-6 text-pink-400" />, text: "Consumir alimentos ligeros y saludables" },
    { id: 6, icon: <Smile className="w-6 h-6 text-indigo-400" />, text: "Realizar una pausa para respirar o meditar 5 minutos" },
  ];

  const toggleHabit = (id) => {
    if (completed.includes(id)) {
      setCompleted(completed.filter((item) => item !== id));
    } else {
      setCompleted([...completed, id]);
    }
  };

  const progreso = Math.round((completed.length / habitos.length) * 100);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-900 via-indigo-900 to-blue-900 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl bg-white/10 backdrop-blur-lg border border-pink-700/40 rounded-3xl p-10 shadow-2xl text-center"
      >
        {/* 🔹 Título */}
        <h1 className="text-4xl font-bold text-pink-300 mb-4">
          Adopta hábitos diurnos saludables ☕
        </h1>
        <p className="text-pink-100 mb-8 leading-relaxed text-lg">
          Lo que haces durante el día afecta directamente tu calidad de sueño.  
          Mantén una rutina activa, come bien y evita la cafeína en exceso.  
          Completa tus hábitos diarios para mejorar tu descanso nocturno 🌞
        </p>

        {/* 🔹 Lista de hábitos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {habitos.map((h) => (
            <motion.div
              key={h.id}
              whileHover={{ scale: 1.05 }}
              className={`p-5 rounded-xl border shadow-md transition-all cursor-pointer ${
                completed.includes(h.id)
                  ? "bg-emerald-700/50 border-emerald-500/60"
                  : "bg-indigo-900/40 border-pink-700/40"
              }`}
              onClick={() => toggleHabit(h.id)}
            >
              <div className="flex items-center gap-3">
                {h.icon}
                <p
                  className={`text-left ${
                    completed.includes(h.id)
                      ? "text-emerald-100 line-through"
                      : "text-pink-100"
                  }`}
                >
                  {h.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 🔹 Progreso diario */}
        <div className="bg-pink-900/40 rounded-xl p-6 mb-10 text-left border border-pink-700/40">
          <h3 className="text-lg font-semibold text-pink-200 mb-3">
            🌸 Tu progreso diario
          </h3>
          <div className="w-full bg-pink-800/40 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-400 to-emerald-400 h-full transition-all"
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
          <p className="mt-3 text-center text-pink-200 font-semibold">
            {progreso}% de tus hábitos completados hoy 💪
          </p>
        </div>

        {/* 🔹 Mensaje motivacional */}
        {progreso === 100 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg font-semibold text-emerald-300 mb-8"
          >
            🌟 ¡Excelente trabajo! Tu cuerpo y mente están listos para un descanso reparador.
          </motion.p>
        )}

        {/* 🔹 Recomendaciones extra */}
        <div className="bg-indigo-900/40 rounded-xl p-6 text-left border border-indigo-700/40 space-y-3">
          <h3 className="text-lg font-semibold text-pink-200">
            💡 Consejos adicionales:
          </h3>
          <ul className="list-disc list-inside text-pink-100/90 space-y-1">
            <li>Haz estiramientos ligeros al despertar.</li>
            <li>Evita usar pantallas mientras comes.</li>
            <li>Realiza una caminata corta después del almuerzo.</li>
            <li>Practica la gratitud o la respiración consciente.</li>
          </ul>
        </div>

        {/* 🔹 Botón de regreso */}
        <button
          onClick={() => router.push("/dashboard")}
          className="mt-10 px-8 py-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-full shadow-lg transition-all"
        >
          ← Volver al panel
        </button>
      </motion.div>
    </main>
  );
}
