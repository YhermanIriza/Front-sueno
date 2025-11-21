"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Smartphone, Clock, Moon, BarChart3 } from "lucide-react";

export default function ControlPantallaPage() {
  const router = useRouter();
  const [screenTime, setScreenTime] = useState("");
  const [age, setAge] = useState("");
  const [feedback, setFeedback] = useState("");
  const [scoreColor, setScoreColor] = useState("bg-sky-600");
  const [scoreWidth, setScoreWidth] = useState("0%");

  const handleEvaluate = () => {
    const hours = parseFloat(screenTime);
    const years = parseInt(age);

    if (isNaN(years) || years <= 0) {
      setFeedback("Por favor, ingresa una edad válida.");
      setScoreWidth("0%");
      return;
    }
    if (isNaN(hours) || hours < 0) {
      setFeedback("Por favor, ingresa un número válido de horas.");
      setScoreWidth("0%");
      return;
    }

    // 🔹 Evaluación según grupo de edad
    if (years < 2) {
      setFeedback("🚫 Para menores de 2 años se recomienda evitar completamente el uso de pantallas.");
      setScoreColor("bg-red-600");
      setScoreWidth("100%");
    } else if (years >= 2 && years <= 12) {
      if (hours <= 2) {
        setFeedback("👶 Excelente: estás dentro del rango recomendado (1–2 horas diarias con contenido educativo).");
        setScoreColor("bg-green-500");
        setScoreWidth("80%");
      } else {
        setFeedback("⚠️ Estás sobrepasando el tiempo ideal para tu edad. Reduce el tiempo y busca contenido educativo.");
        setScoreColor("bg-yellow-500");
        setScoreWidth("50%");
      }
    } else if (years >= 13 && years <= 18) {
      if (hours <= 2) {
        setFeedback("👧 Muy bien: mantienes un uso saludable de pantallas fuera del horario escolar.");
        setScoreColor("bg-green-500");
        setScoreWidth("90%");
      } else {
        setFeedback("🚫 Estás usando pantallas más de lo recomendado (máx. 2 horas de ocio diario). Intenta reducirlo.");
        setScoreColor("bg-red-500");
        setScoreWidth("40%");
      }
    } else if (years > 18) {
      if (hours <= 3) {
        setFeedback("📱 Buen equilibrio digital: mantienes un tiempo razonable de uso recreativo.");
        setScoreColor("bg-green-500");
        setScoreWidth("85%");
      } else {
        setFeedback("⚠️ Intenta limitar el uso recreativo de pantallas a 2–3 horas diarias y hacer pausas frecuentes.");
        setScoreColor("bg-orange-500");
        setScoreWidth("45%");
      }
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-950 via-indigo-900 to-blue-800 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl bg-white/10 backdrop-blur-lg border border-sky-700/40 rounded-3xl p-10 shadow-2xl text-center"
      >
        {/* 🔹 Título */}
        <h1 className="text-4xl font-bold text-sky-300 mb-4">
          Controla tu tiempo de pantalla
        </h1>
        <p className="text-sky-100 mb-8 leading-relaxed text-lg">
          El uso prolongado de dispositivos electrónicos, especialmente antes de dormir, 
          puede alterar la producción de <strong>melatonina</strong> —la hormona del sueño—, 
          y generar <strong>insomnio, fatiga visual</strong> y <strong>dificultad para concentrarse</strong>.  
          Aprender a equilibrar el tiempo frente a las pantallas es clave para mejorar tu descanso.
        </p>

        {/* 🔹 Iconos ilustrativos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-sky-900/40 rounded-xl border border-sky-700/50 shadow-md"
          >
            <Smartphone className="w-10 h-10 mx-auto mb-3 text-sky-300" />
            <p className="text-sm text-sky-100">Reduce el brillo nocturno</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-indigo-900/40 rounded-xl border border-indigo-700/50 shadow-md"
          >
            <Clock className="w-10 h-10 mx-auto mb-3 text-indigo-300" />
            <p className="text-sm text-indigo-100">Desconéctate 1 hora antes de dormir</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-blue-900/40 rounded-xl border border-blue-700/50 shadow-md"
          >
            <Moon className="w-10 h-10 mx-auto mb-3 text-blue-300" />
            <p className="text-sm text-blue-100">Activa el modo nocturno</p>
          </motion.div>
        </div>

        {/* 🔹 Estadísticas educativas */}
        <div className="bg-sky-900/40 rounded-xl p-6 text-left mb-10 border border-sky-700/40">
          <h3 className="text-xl font-semibold text-sky-200 mb-2 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-300" />
            Datos relevantes:
          </h3>
          <ul className="list-disc list-inside text-sky-100/90 space-y-2">
            <li>📱 El 68% de los jóvenes en Medellín usa pantallas hasta minutos antes de dormir.</li>
            <li>💤 Dormir con el celular cerca aumenta los despertares nocturnos en un 35%.</li>
            <li>🌙 Reducir 1 hora diaria de pantalla mejora el sueño en un 20% promedio.</li>
          </ul>
        </div>

        {/* 🔹 Mini test interactivo con barra de progreso */}
        <div className="bg-indigo-900/40 rounded-xl p-6 mb-10 text-left border border-indigo-700/40">
          <h3 className="text-xl font-semibold text-indigo-200 mb-3">
            ⏱ Evalúa tu tiempo frente a la pantalla
          </h3>
          <p className="text-indigo-100 mb-4">
            Ingresa tu edad y cuántas horas en promedio usas tu celular o computador al día:
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-center mb-4">
            <input
              type="number"
              placeholder="Edad (años)"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="px-4 py-2 rounded-lg text-gray-800 w-full sm:w-1/3 focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <input
              type="number"
              placeholder="Horas de uso diario"
              value={screenTime}
              onChange={(e) => setScreenTime(e.target.value)}
              className="px-4 py-2 rounded-lg text-gray-800 w-full sm:w-1/3 focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <button
              onClick={handleEvaluate}
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2 rounded-lg transition-all shadow-md"
            >
              Evaluar
            </button>
          </div>

          {/* 🔹 Barra de progreso visual */}
          <div className="w-full h-3 bg-sky-800 rounded-full overflow-hidden mt-4">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: scoreWidth }}
              transition={{ duration: 0.8 }}
              className={`h-full ${scoreColor}`}
            />
          </div>

          {feedback && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sky-200 font-medium"
            >
              {feedback}
            </motion.p>
          )}
        </div>

        {/* 🔹 Recomendaciones */}
        <div className="bg-sky-900/40 rounded-xl p-6 text-left space-y-3 border border-sky-700/40">
          <h3 className="text-lg font-semibold text-sky-200">💡 Recomendaciones prácticas:</h3>
          <ul className="list-disc list-inside text-sky-100/90 space-y-1">
            <li>Usa aplicaciones de control digital como <strong>Digital Wellbeing</strong> o <strong>Focus Mode</strong>.</li>
            <li>Evita usar pantallas al menos <strong>1 hora antes de dormir</strong>.</li>
            <li>Desactiva notificaciones no urgentes durante la noche.</li>
            <li>Coloca tu celular fuera del alcance de la cama.</li>
            <li>Practica una rutina de desconexión con música suave o lectura ligera.</li>
          </ul>
        </div>

        {/* 🔹 Botón de regreso */}
        <button
          onClick={() => router.push("/dashboard")}
          className="mt-10 px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-full shadow-lg transition-all"
        >
          ← Volver al panel
        </button>
      </motion.div>
    </main>
  );
}
