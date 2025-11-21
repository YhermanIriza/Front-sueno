"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Sun, Moon, Calendar, Trophy, Clock } from "lucide-react";

export default function HorariosRegularesPage() {
  const router = useRouter();

  // Estados del formulario
  const [horaDormir, setHoraDormir] = useState("");
  const [horaDespertar, setHoraDespertar] = useState("");
  const [registro, setRegistro] = useState([]);
  const [mensaje, setMensaje] = useState("");

  // Agregar registro diario
  const handleAgregar = () => {
    if (!horaDormir || !horaDespertar) {
      setMensaje("Por favor, completa ambas horas antes de guardar 🕓");
      return;
    }

    const nuevo = {
      id: Date.now(),
      dormir: horaDormir,
      despertar: horaDespertar,
      fecha: new Date().toLocaleDateString(),
    };
    setRegistro([nuevo, ...registro]);
    setMensaje("✅ Registro guardado correctamente");
    setHoraDormir("");
    setHoraDespertar("");
  };

  // Calcular consistencia (premio semanal)
  const progreso = Math.min(registro.length * 15, 100);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-blue-900 to-sky-900 text-white flex flex-col items-center justify-start px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl bg-white/10 backdrop-blur-lg border border-indigo-700/40 rounded-3xl p-10 shadow-2xl text-center"
      >
        {/* 🔹 Título */}
        <h1 className="text-4xl font-bold text-sky-300 mb-4">
          Mantén horarios regulares 🌞
        </h1>
        <p className="text-sky-100 mb-8 leading-relaxed text-lg">
          Dormir y despertar a la misma hora todos los días ayuda a sincronizar tu{" "}
          <strong>reloj biológico</strong> 🧠.  
          Registra tus horarios para mantener un ritmo saludable y mejorar tu descanso.
        </p>

        {/* 🔹 Consejos principales */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-sky-900/40 rounded-xl border border-sky-700/50 shadow-md"
          >
            <Sun className="w-10 h-10 mx-auto mb-3 text-yellow-300" />
            <p className="text-sm text-sky-100">Despierta siempre a la misma hora ☀️</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-indigo-900/40 rounded-xl border border-indigo-700/50 shadow-md"
          >
            <Moon className="w-10 h-10 mx-auto mb-3 text-indigo-300" />
            <p className="text-sm text-sky-100">Acuéstate antes de la medianoche 🌙</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-blue-900/40 rounded-xl border border-blue-700/50 shadow-md"
          >
            <Clock className="w-10 h-10 mx-auto mb-3 text-blue-300" />
            <p className="text-sm text-sky-100">Evita variar tus horarios más de 30 min.</p>
          </motion.div>
        </div>

        {/* 🔹 Formulario de registro */}
        <div className="bg-indigo-900/40 rounded-xl p-6 mb-10 text-left border border-indigo-700/40">
          <h3 className="text-xl font-semibold text-sky-200 mb-3 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-sky-300" /> Registra tus horarios diarios
          </h3>
          <p className="text-sky-100 mb-4">
            Lleva un control de tus hábitos de sueño durante la semana.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-sky-200 mb-1">Hora de dormir:</label>
              <input
                type="time"
                value={horaDormir}
                onChange={(e) => setHoraDormir(e.target.value)}
                className="px-4 py-2 rounded-lg text-gray-800 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-sky-200 mb-1">Hora de despertar:</label>
              <input
                type="time"
                value={horaDespertar}
                onChange={(e) => setHoraDespertar(e.target.value)}
                className="px-4 py-2 rounded-lg text-gray-800 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleAgregar}
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2 rounded-lg transition-all shadow-md"
          >
            Guardar registro
          </button>

          {mensaje && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sky-200 font-medium"
            >
              {mensaje}
            </motion.p>
          )}
        </div>

        {/* 🔹 Tabla de registros */}
        {registro.length > 0 && (
          <div className="bg-sky-900/40 rounded-xl p-6 mb-10 border border-sky-700/40 text-left overflow-x-auto">
            <h3 className="text-lg font-semibold text-sky-200 mb-3">
              🗓️ Historial de sueño
            </h3>
            <table className="w-full text-sky-100 text-sm border-collapse">
              <thead>
                <tr className="text-sky-300 border-b border-sky-700">
                  <th className="py-2 text-left">Fecha</th>
                  <th className="py-2 text-left">Dormir</th>
                  <th className="py-2 text-left">Despertar</th>
                </tr>
              </thead>
              <tbody>
                {registro.map((r) => (
                  <tr key={r.id} className="border-b border-sky-800/40">
                    <td className="py-2">{r.fecha}</td>
                    <td className="py-2">{r.dormir}</td>
                    <td className="py-2">{r.despertar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 🔹 Barra de progreso semanal */}
        <div className="bg-blue-900/40 rounded-xl p-6 text-left border border-blue-700/40">
          <h3 className="text-lg font-semibold text-sky-200 mb-2 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" /> Tu progreso semanal
          </h3>
          <p className="text-sky-100 mb-3">
            Cada registro que completes mejora tu constancia y calidad de sueño.
          </p>
          <div className="w-full bg-sky-800/50 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-yellow-400 to-green-400 h-full transition-all"
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
          <p className="mt-2 text-center text-sky-200 font-semibold">
            {progreso}% de consistencia esta semana 🌟
          </p>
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
