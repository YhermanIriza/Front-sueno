"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  BedDouble,
  Bell,
  Timer,
  Music,
  BookOpenText,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

export default function DesconexionPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [customMinutes, setCustomMinutes] = useState("");
  const [message, setMessage] = useState("");
  const alarmRef = useRef(null);

  // 🔊 Inicializa el sonido (seguro y compatible)
  useEffect(() => {
    try {
      alarmRef.current = new Audio("/sounds/alarma.mp3");
      alarmRef.current.volume = 0.7;

      // Revisión de compatibilidad
      if (!alarmRef.current.canPlayType("audio/mpeg")) {
        console.warn("⚠️ Este navegador no soporta MP3. Usa formato .wav o .ogg.");
      }
    } catch (error) {
      console.error("❌ Error al cargar el sonido:", error);
    }
  }, []);

  // ⏳ Control del temporizador
  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setMessage("⏰ ¡Tiempo cumplido! Desconéctate y prepárate para dormir 😴");

      // 🔔 Reproduce la alarma
      if (alarmRef.current) {
        alarmRef.current.currentTime = 0;
        alarmRef.current
          .play()
          .then(() => console.log("✅ Sonido reproducido."))
          .catch((err) => console.warn("⚠️ Bloqueo o error de sonido:", err));
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  // 🔹 Inicia el contador (con desbloqueo de audio)
  const handleStart = (minutes) => {
    const totalSeconds = minutes * 60;
    setTimeLeft(totalSeconds);
    setIsRunning(true);
    setMessage("");

    // Autorización previa para el audio (por política del navegador)
    if (alarmRef.current) {
      alarmRef.current.play().then(() => alarmRef.current.pause());
    }
  };

  const handleCustomStart = () => {
    const minutes = parseFloat(customMinutes);
    if (isNaN(minutes) || minutes <= 0) {
      setMessage("Por favor, ingresa un tiempo válido en minutos.");
      return;
    }
    handleStart(minutes);
    setCustomMinutes("");
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setMessage("⏹️ Temporizador reiniciado.");
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-sky-950 to-blue-900 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl bg-white/10 backdrop-blur-lg border border-indigo-700/40 rounded-3xl p-10 shadow-2xl text-center"
      >
        {/* 🔹 Título */}
        <h1 className="text-4xl font-bold text-indigo-300 mb-4">
          Crea una rutina de desconexión 🛏️
        </h1>
        <p className="text-indigo-100 mb-8 leading-relaxed text-lg">
          Desconectarte de las pantallas antes de dormir ayuda a tu mente y
          cuerpo a relajarse. Establece una hora fija para apagar tus
          dispositivos y dedica unos minutos a actividades tranquilas que
          favorezcan el descanso.
        </p>

        {/* 🔹 Iconos informativos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-indigo-900/40 rounded-xl border border-indigo-700/50 shadow-md"
          >
            <Bell className="w-10 h-10 mx-auto mb-3 text-indigo-300" />
            <p className="text-sm text-indigo-100">Activa modo “No molestar”.</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-blue-900/40 rounded-xl border border-blue-700/50 shadow-md"
          >
            <Music className="w-10 h-10 mx-auto mb-3 text-blue-300" />
            <p className="text-sm text-blue-100">Escucha música relajante.</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-sky-900/40 rounded-xl border border-sky-700/50 shadow-md"
          >
            <BookOpenText className="w-10 h-10 mx-auto mb-3 text-sky-300" />
            <p className="text-sm text-sky-100">Lee algo ligero o medita.</p>
          </motion.div>
        </div>

        {/* 🔹 Temporizador */}
        <div className="bg-indigo-900/40 rounded-xl p-6 mb-10 text-left border border-indigo-700/40">
          <h3 className="text-xl font-semibold text-indigo-200 mb-3 flex items-center gap-2">
            <Timer className="w-6 h-6 text-indigo-300" /> Temporizador de
            desconexión
          </h3>
          <p className="text-indigo-100 mb-4">
            Configura un tiempo para desconectarte del celular o computador. Al
            finalizar, sonará una alarma para recordarte que es hora de
            descansar.
          </p>

          {/* 🔸 Botones de tiempo rápido */}
          <div className="flex flex-wrap gap-3 items-center mb-4">
            {[10, 20, 30, 45, 60].map((min) => (
              <button
                key={min}
                onClick={() => handleStart(min)}
                className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
              >
                {min} min
              </button>
            ))}
          </div>

          {/* 🔸 Tiempo personalizado */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
            <input
              type="number"
              value={customMinutes}
              onChange={(e) => setCustomMinutes(e.target.value)}
              placeholder="Minutos personalizados..."
              className="px-4 py-2 rounded-lg text-gray-800 w-full sm:w-1/2 focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <button
              onClick={handleCustomStart}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg transition-all shadow-md"
            >
              Iniciar
            </button>
          </div>

          {/* 🔸 Estado del temporizador */}
          {timeLeft > 0 && (
            <div className="flex flex-col items-center gap-3 mt-4">
              <p className="text-lg font-bold text-indigo-300">
                ⏳ Tiempo restante: {formatTime(timeLeft)}
              </p>
              <div className="flex gap-3">
                {isRunning ? (
                  <button
                    onClick={() => setIsRunning(false)}
                    className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-5 py-2 rounded-lg transition-all"
                  >
                    <Pause className="w-4 h-4" /> Pausar
                  </button>
                ) : (
                  <button
                    onClick={() => setIsRunning(true)}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition-all"
                  >
                    <Play className="w-4 h-4" /> Reanudar
                  </button>
                )}

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg transition-all"
                >
                  <RotateCcw className="w-4 h-4" /> Reiniciar
                </button>
              </div>
            </div>
          )}

          {message && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sky-200 font-medium"
            >
              {message}
            </motion.p>
          )}
        </div>

        {/* 🔹 Recomendaciones */}
        <div className="bg-sky-900/40 rounded-xl p-6 text-left space-y-3 border border-sky-700/40">
          <h3 className="text-lg font-semibold text-sky-200">
            💡 Recomendaciones para tu rutina nocturna:
          </h3>
          <ul className="list-disc list-inside text-sky-100/90 space-y-1">
            <li>Evita pantallas al menos 30 minutos antes de dormir.</li>
            <li>Lee o escucha música suave en lugar de usar redes sociales.</li>
            <li>Respira profundo y relaja tu cuerpo antes de ir a la cama.</li>
            <li>Apaga las luces intensas y mantén tu habitación fresca.</li>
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
