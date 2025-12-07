"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Bell,
  Timer,
  Music,
  BookOpenText,
  Pause,
  Play,
  RotateCcw,
  Moon,
} from "lucide-react";

export default function DesconexionPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(0); // Duración total para el progreso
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
      setMessage("¡Tiempo cumplido! Es hora de desconectar y prepararse para un sueño reparador.");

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
    setDuration(totalSeconds);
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

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setDuration(0);
    setMessage("⏹️ Temporizador reiniciado.");
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const progress = duration > 0 ? (timeLeft / duration) : 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-sky-950 text-white flex flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl bg-black/20 backdrop-blur-xl border border-sky-700/20 rounded-3xl p-8 md:p-12 shadow-2xl shadow-sky-900/20"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Columna Izquierda: Título y Actividades */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-sky-300 mb-4">
              Ritual de Desconexión
            </h1>
            <p className="text-sky-100/80 mb-8 leading-relaxed text-lg">
              Dedica un momento sagrado antes de dormir para calmar tu mente.
              Usa este temporizador para alejarte de las pantallas y sumergirte
              en una actividad relajante.
            </p>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-sky-200 mb-3">
                Sugerencias para tu ritual:
              </h3>
              <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-4 p-4 bg-sky-900/40 rounded-xl border border-sky-700/40">
                <BookOpenText className="w-8 h-8 text-sky-300 flex-shrink-0" />
                <p className="text-sky-100">Lee un libro (no en una pantalla).</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-4 p-4 bg-indigo-900/40 rounded-xl border border-indigo-700/40">
                <Music className="w-8 h-8 text-indigo-300 flex-shrink-0" />
                <p className="text-indigo-100">Escucha música suave o un podcast tranquilo.</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-4 p-4 bg-purple-900/40 rounded-xl border border-purple-700/40">
                <Bell className="w-8 h-8 text-purple-300 flex-shrink-0" />
                <p className="text-purple-100">Medita o practica la respiración profunda.</p>
              </motion.div>
            </div>
          </div>

          {/* Columna Derecha: Temporizador */}
          <div className="flex flex-col items-center justify-center">
            {/* Dial del Temporizador */}
            <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center mb-6">
              <svg className="absolute inset-0" viewBox="0 0 100 100">
                <circle
                  cx="50" cy="50" r="45"
                  className="stroke-current text-sky-900/50"
                  strokeWidth="5" fill="none"
                />
                <motion.circle
                  cx="50" cy="50" r="45"
                  className="stroke-current text-sky-400"
                  strokeWidth="5" fill="none"
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 1 - progress }}
                  transition={{ duration: 1 }}
                  pathLength="1"
                />
              </svg>
              <div className="z-10 text-center">
                {timeLeft > 0 ? (
                  <span className="text-5xl md:text-6xl font-mono font-bold text-sky-200">
                    {formatTime(timeLeft)}
                  </span>
                ) : (
                  <Moon className="w-20 h-20 text-sky-500" />
                )}
              </div>
            </div>

            {/* Controles del Temporizador */}
            <AnimatePresence mode="wait">
              {timeLeft > 0 ? (
                <motion.div
                  key="controls"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-4"
                >
                  {isRunning ? (
                    <button onClick={() => setIsRunning(false)} className="p-4 bg-yellow-600/80 hover:bg-yellow-500/80 rounded-full transition-all shadow-lg">
                      <Pause className="w-6 h-6 text-white" />
                    </button>
                  ) : (
                    <button onClick={() => setIsRunning(true)} className="p-4 bg-green-600/80 hover:bg-green-500/80 rounded-full transition-all shadow-lg">
                      <Play className="w-6 h-6 text-white" />
                    </button>
                  )}
                  <button onClick={handleReset} className="p-4 bg-red-600/80 hover:bg-red-500/80 rounded-full transition-all shadow-lg">
                    <RotateCcw className="w-6 h-6 text-white" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="selector"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="w-full flex flex-col items-center gap-4"
                >
                  <div className="flex flex-wrap justify-center gap-3">
                    {[10, 20, 30, 45].map((min) => (
                      <button
                        key={min}
                        onClick={() => handleStart(min)}
                        className="bg-sky-800/70 hover:bg-sky-700/90 text-sky-200 px-4 py-2 rounded-full font-semibold transition-all"
                      >
                        {min} min
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 w-full max-w-xs">
                    <input
                      type="number"
                      value={customMinutes}
                      onChange={(e) => setCustomMinutes(e.target.value)}
                      placeholder="O elige minutos..."
                      className="px-4 py-2 rounded-full text-gray-800 w-full bg-sky-100/90 focus:ring-2 focus:ring-sky-400 outline-none text-center"
                    />
                    <button
                      onClick={handleCustomStart}
                      disabled={!customMinutes}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2 rounded-full transition-all shadow-md disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                      <Play className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mensaje de Estado */}
            <AnimatePresence>
              {message && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mt-6 text-center font-medium ${
                    timeLeft === 0 && isRunning === false ? "text-green-400" : "text-sky-200"
                  }`}
                >
                  {timeLeft === 0 && isRunning === false ? `⏰ ${message}` : message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        
      </motion.div>
    </main>
  );
}
