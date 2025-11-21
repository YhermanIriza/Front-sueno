"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Brain, Heart, Smile, BookOpenText } from "lucide-react";

export default function ContenidoPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-sky-950 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl bg-white/10 backdrop-blur-lg border border-indigo-700/40 rounded-3xl p-10 shadow-2xl text-center"
      >
        {/* 🔹 Título */}
        <h1 className="text-4xl font-bold text-indigo-300 mb-4">
          Cuida el contenido que consumes 🧠
        </h1>
        <p className="text-indigo-100 mb-8 leading-relaxed text-lg">
          El tipo de contenido que ves antes de dormir puede influir en tu mente y en la calidad de tu descanso. 
          Evita videos o noticias que generen ansiedad o estrés, y opta por contenido relajante, educativo o positivo.
        </p>

        {/* 🔹 Sección ilustrativa */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-indigo-900/40 rounded-xl border border-indigo-700/50 shadow-md"
          >
            <Smile className="w-10 h-10 mx-auto mb-3 text-indigo-300" />
            <p className="text-sm text-indigo-100">
              Prioriza contenido que te genere calma y bienestar emocional.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-purple-900/40 rounded-xl border border-purple-700/50 shadow-md"
          >
            <Heart className="w-10 h-10 mx-auto mb-3 text-pink-300" />
            <p className="text-sm text-indigo-100">
              Evita interacciones o publicaciones que alimenten la ansiedad o la comparación social.
            </p>
          </motion.div>
        </div>

        {/* 🔹 Recomendaciones prácticas */}
        <div className="bg-indigo-900/40 rounded-xl p-6 text-left space-y-3 border border-indigo-700/40 mb-8">
          <h3 className="text-lg font-semibold text-indigo-200">💡 Consejos prácticos:</h3>
          <ul className="list-disc list-inside text-indigo-100/90 space-y-1">
            <li>Evita redes sociales o series intensas una hora antes de dormir.</li>
            <li>Prefiere videos educativos o relajantes si usas pantalla por la noche.</li>
            <li>Guarda el celular fuera del alcance visual mientras te relajas.</li>
            <li>Escucha podcasts o música suave en lugar de mirar la pantalla.</li>
          </ul>
        </div>

        {/* 🔹 Lecturas o recursos sugeridos */}
        <div className="bg-sky-900/40 rounded-xl p-6 text-left border border-sky-700/40">
          <h3 className="text-lg font-semibold text-sky-200 mb-2 flex items-center gap-2">
            <BookOpenText className="w-6 h-6 text-sky-300" />
            Recursos recomendados:
          </h3>
          <ul className="list-disc list-inside text-sky-100/90 space-y-1">
            <li>
              <a
                href="https://www.headspace.com/"
                target="_blank"
                className="text-sky-300 hover:underline"
              >
                Headspace
              </a>{" "}
              – App de meditación guiada y mindfulness.
            </li>
            <li>
              <a
                href="https://insighttimer.com/"
                target="_blank"
                className="text-sky-300 hover:underline"
              >
                Insight Timer
              </a>{" "}
              – Música relajante y charlas de bienestar.
            </li>
            <li>
              <a
                href="https://www.sleepfoundation.org/"
                target="_blank"
                className="text-sky-300 hover:underline"
              >
                Sleep Foundation
              </a>{" "}
              – Artículos sobre higiene del sueño.
            </li>
          </ul>
        </div>

        {/* 🔹 Botón de regreso */}
        <button
          onClick={() => router.push("/dashboard")}
          className="mt-10 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full shadow-lg transition-all"
        >
          ← Volver al panel
        </button>
      </motion.div>
    </main>
  );
}
