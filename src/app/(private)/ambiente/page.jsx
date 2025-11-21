"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Moon, Music, Wind, BookOpen, BedDouble, VolumeX, Star } from "lucide-react";

export default function EntornoDescansoPage() {
  const router = useRouter();
  const [mode, setMode] = useState(null);

  const opciones = [
    {
      id: "silencio",
      icon: <VolumeX className="w-8 h-8 text-indigo-300" />,
      title: "Modo Silencio",
      desc: "Apaga notificaciones, baja el brillo y deja el teléfono lejos de la cama.",
      consejos: [
        "Activa el modo 'No molestar'.",
        "Deja el celular fuera del alcance visual.",
        "Apaga el Wi-Fi si no lo necesitas.",
      ],
    },
    {
      id: "musica",
      icon: <Music className="w-8 h-8 text-sky-300" />,
      title: "Música Relajante",
      desc: "Escucha sonidos de lluvia, olas o piano suave para reducir la tensión.",
      consejos: [
        "Evita auriculares ajustados.",
        "Usa volúmenes bajos y ritmos lentos.",
        "Elige playlists con sonidos naturales o binaurales.",
      ],
    },
    {
      id: "naturaleza",
      icon: <Wind className="w-8 h-8 text-blue-300" />,
      title: "Sonidos de la Naturaleza",
      desc: "Simula el ambiente exterior para relajar cuerpo y mente.",
      consejos: [
        "Prueba sonidos de bosque, lluvia o viento.",
        "Evita ruidos intermitentes o fuertes.",
        "Deja que el sonido se apague automáticamente tras 30 minutos.",
      ],
    },
    {
      id: "lectura",
      icon: <BookOpen className="w-8 h-8 text-indigo-200" />,
      title: "Lectura Ligera",
      desc: "Leer algo tranquilo ayuda a reducir la actividad mental.",
      consejos: [
        "Usa luz cálida o amarilla.",
        "Evita pantallas con luz azul.",
        "Lee en papel o en modo lectura nocturna.",
      ],
    },
    {
      id: "descanso_total",
      icon: <BedDouble className="w-8 h-8 text-sky-200" />,
      title: "Descanso Total",
      desc: "El entorno perfecto: sin distracciones, temperatura cómoda y oscuridad total.",
      consejos: [
        "Asegúrate de que tu habitación esté oscura.",
        "Ajusta la temperatura entre 18°C y 22°C.",
        "Usa ropa cómoda y ventilada.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-950 via-indigo-900 to-blue-900 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full bg-white/10 backdrop-blur-lg border border-sky-700/40 rounded-3xl p-10 shadow-2xl"
      >
        {/* 🔹 Título principal */}
        <h1 className="text-4xl font-bold text-sky-300 text-center mb-4">
          🌙 Mejora tu entorno de descanso
        </h1>
        <p className="text-center text-sky-100 mb-10 leading-relaxed text-lg">
          Cada persona tiene su propia forma de relajarse.  
          Explora los modos disponibles y crea tu espacio ideal para dormir mejor.
        </p>

        {/* 🔹 Selección de modos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {opciones.map((op) => (
            <motion.div
              key={op.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setMode(op.id)}
              className={`cursor-pointer p-6 rounded-2xl text-center border transition-all shadow-md ${
                mode === op.id
                  ? "bg-sky-900/60 border-sky-500"
                  : "bg-sky-900/30 border-sky-700/40 hover:border-sky-500/40"
              }`}
            >
              <div className="flex justify-center mb-3">{op.icon}</div>
              <h3 className="text-xl font-semibold text-sky-200">{op.title}</h3>
              <p className="text-sky-100 text-sm mt-2">{op.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* 🔹 Detalle de la selección */}
        {mode && (
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-indigo-900/40 p-6 rounded-2xl border border-indigo-700/40"
          >
            {(() => {
              const seleccionado = opciones.find((op) => op.id === mode);
              return (
                <>
                  <h3 className="text-2xl font-semibold text-sky-300 mb-3 flex items-center gap-2">
                    <Star className="w-6 h-6 text-sky-300" /> {seleccionado.title}
                  </h3>
                  <p className="text-sky-100 mb-4">{seleccionado.desc}</p>
                  <ul className="list-disc list-inside text-sky-100/90 space-y-2">
                    {seleccionado.consejos.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </>
              );
            })()}
          </motion.div>
        )}

        {/* 🔹 Botón de regreso */}
        <div className="flex justify-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="mt-10 px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-full shadow-lg transition-all"
          >
            ← Volver al panel
          </button>
        </div>
      </motion.div>
    </main>
  );
}
