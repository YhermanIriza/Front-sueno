"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  BrainCircuit,
  BookOpen,
  PhoneOff,
  Flame,
  GlassWater,
  Salad,
  Coffee,
  Sunrise,
  MoonStar,
  Bed,
  Sparkles,
  Loader2,
} from "lucide-react";

export default function SantuarioBienestarPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  
  const [completed, setCompleted] = useState([]);
  const [consejo, setConsejo] = useState("");
  const [isLoadingConsejo, setIsLoadingConsejo] = useState(false);
  const [isLoadingHabits, setIsLoadingHabits] = useState(true);
  const [reflexion, setReflexion] = useState("");

  const habitos = {
    mente: [
      { id: 'mindfulness', icon: <BrainCircuit className="w-6 h-6 text-cyan-300" />, text: "Meditar o practicar mindfulness por 10 minutos." },
      { id: 'gratitude', icon: <BookOpen className="w-6 h-6 text-cyan-300" />, text: "Escribir tres cosas por las que estás agradecido/a." },
      { id: 'digital_detox', icon: <PhoneOff className="w-6 h-6 text-cyan-300" />, text: "Designar una hora de \"detox digital\" sin pantallas." },
    ],
    nutricion: [
      { id: 'hydration', icon: <GlassWater className="w-6 h-6 text-emerald-300" />, text: "Mantener una hidratación adecuada durante el día." },
      { id: 'healthy_dinner', icon: <Salad className="w-6 h-6 text-emerald-300" />, text: "Priorizar alimentos integrales y nutritivos en tu cena." },
      { id: 'no_caffeine', icon: <Coffee className="w-6 h-6 text-emerald-300" />, text: "Evitar cafeína y estimulantes 8 horas antes de dormir." },
    ],
    sueno: [
      { id: 'morning_light', icon: <Sunrise className="w-6 h-6 text-amber-300" />, text: "Exponerse a la luz natural por la mañana." },
      { id: 'bedtime_ritual', icon: <MoonStar className="w-6 h-6 text-amber-300" />, text: "Crear un ritual relajante antes de dormir (leer, música suave)." },
      { id: 'sleep_environment', icon: <Bed className="w-6 h-6 text-amber-300" />, text: "Asegurar que tu dormitorio esté oscuro, fresco y silencioso." },
    ]
  };

  const allHabits = [...habitos.mente, ...habitos.nutricion, ...habitos.sueno];

  // Cargar hábitos completados del día
  useEffect(() => {
    const loadHabits = async () => {
      if (!user) return;
      
      try {
        setIsLoadingHabits(true);
        
        // Primero cargar desde localStorage
        const saved = localStorage.getItem('completedHabits');
        if (saved) {
          setCompleted(JSON.parse(saved));
        }

        // Intentar cargar desde backend
        const token = localStorage.getItem('token');
        
        if (token) {
          try {
            const response = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/api/habits/today`,
              {
                headers: {
                  'Authorization': `Bearer ${token}`,
                },
              }
            );

            if (response.ok) {
              const data = await response.json();
              const habitIds = data.map(h => h.habit_id);
              setCompleted(habitIds);
              localStorage.setItem('completedHabits', JSON.stringify(habitIds));
              console.log('✅ Hábitos cargados desde backend');
            } else {
              console.log('⚠️ Backend no disponible, usando datos locales');
            }
          } catch (backendError) {
            console.log('⚠️ No se pudo conectar al backend:', backendError);
          }
        }
      } catch (error) {
        console.error('Error cargando hábitos:', error);
      } finally {
        setIsLoadingHabits(false);
      }
    };

    if (!authLoading) {
      loadHabits();
    }
  }, [user, authLoading]);

  // Guardar reflexión en localStorage
  useEffect(() => {
    localStorage.setItem('dailyReflexion', reflexion);
  }, [reflexion]);

  const toggleHabit = async (habitId) => {
    if (!user) {
      alert('Debes iniciar sesión para guardar tus hábitos');
      router.push('/login');
      return;
    }

    const isCompleted = completed.includes(habitId);
    const newCompleted = isCompleted 
      ? completed.filter(id => id !== habitId)
      : [...completed, habitId];
    
    // Actualizar inmediatamente en el UI
    setCompleted(newCompleted);
    localStorage.setItem('completedHabits', JSON.stringify(newCompleted));
    
    // Intentar sincronizar con el backend
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.log('⚠️ No hay token, guardando solo localmente');
        return;
      }

      if (isCompleted) {
        // Desmarcar hábito - eliminar del backend
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/habits/${habitId}`,
          {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          console.log('✅ Hábito eliminado del backend');
        } else {
          console.log('⚠️ No se pudo eliminar del backend, pero se guardó localmente');
        }
      } else {
        // Marcar hábito - enviar al backend
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/habits`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              habit_id: habitId,
            }),
          }
        );

        if (response.ok) {
          console.log('✅ Hábito guardado en backend');
        } else {
          console.log('⚠️ No se pudo guardar en backend, pero se guardó localmente');
        }
      }
    } catch (error) {
      console.log('⚠️ Error al sincronizar con backend:', error.message);
      // No mostramos error al usuario porque el cambio ya se guardó localmente
    }
  };

  const handleReflexionChange = (e) => {
    setReflexion(e.target.value);
  };

  const getConsejoFromAI = () => {
    setIsLoadingConsejo(true);
    setConsejo("");

    const consejosPredefinidos = [
      "Recuerda que la hidratación no solo es física, también clarifica la mente. Un vaso de agua puede ser una excelente pausa mental.",
      "La gratitud reconfigura tu cerebro hacia la positividad. Al final del día, piensa en un pequeño logro, no importa cuán simple sea.",
      "La luz del sol matutina es la señal más potente para tu reloj biológico. Incluso 10 minutos pueden hacer una gran diferencia.",
      "Si te sientes abrumado, prueba la técnica de respiración 4-7-8: inhala por 4 segundos, sostén por 7 y exhala lentamente por 8.",
      "Una cena ligera no solo ayuda a la digestión, sino que evita que tu cuerpo trabaje de más cuando debería estar descansando.",
    ];

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * consejosPredefinidos.length);
      setConsejo(consejosPredefinidos[randomIndex]);
      setIsLoadingConsejo(false);
    }, 2000);
  };

  const progreso = Math.round((completed.length / allHabits.length) * 100);

  if (authLoading || isLoadingHabits) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-teal-950 to-indigo-950">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-teal-950 to-indigo-950 text-white flex flex-col items-center justify-start px-4 sm:px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl bg-black/20 backdrop-blur-xl border border-cyan-700/20 rounded-3xl p-8 md:p-12 shadow-2xl shadow-cyan-900/20"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-4">
            Santuario de Bienestar
          </h1>
          <p className="text-cyan-100/80 max-w-3xl mx-auto leading-relaxed text-lg">
            Cultiva tu equilibrio diario. Pequeños hábitos en mente, nutrición y sueño construyen una base sólida para tu bienestar general.
          </p>
        </div>

        {/* Progreso General */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-cyan-200 mb-3 text-center">Tu Progreso Holístico</h3>
          <div className="w-full bg-cyan-900/50 rounded-full h-4 overflow-hidden border border-cyan-800/60">
            <motion.div
              className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progreso}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>
          <p className="mt-3 text-center text-cyan-200 font-semibold">{progreso}% completado. ¡Sigue así! 💪</p>
        </div>

        {/* Secciones de Hábitos */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {Object.entries(habitos).map(([categoria, lista]) => (
            <div key={categoria} className="bg-gray-900/30 p-6 rounded-2xl border border-gray-700/40">
              <h2 className="text-2xl font-bold mb-4 capitalize text-center text-white">{categoria}</h2>
              <div className="space-y-4">
                {lista.map((h) => (
                  <motion.div
                    key={h.id}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => toggleHabit(h.id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer flex items-center gap-4 ${
                      completed.includes(h.id)
                        ? "bg-emerald-800/50 border-emerald-600"
                        : "bg-cyan-950/50 border-cyan-800/70 hover:border-cyan-600"
                    }`}
                  >
                    <div className="flex-shrink-0">{h.icon}</div>
                    <p className={`text-left text-sm ${completed.includes(h.id) ? "text-gray-400 line-through" : "text-cyan-100"}`}>
                      {h.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Reflexión del Día */}
        <div className="bg-gradient-to-br from-indigo-900/60 to-blue-950/60 rounded-2xl p-8 border border-indigo-700/50">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <Sparkles className="w-6 h-6" /> Reflexión del Día
          </h3>
          <p className="text-indigo-200/80 mb-6">
            Usa este espacio para anotar un pensamiento, una gratitud o una intención para tu día.
          </p>
          <textarea
            value={reflexion}
            onChange={handleReflexionChange}
            placeholder="¿Qué tienes en mente hoy?"
            className="w-full p-4 rounded-lg bg-indigo-950/70 text-white placeholder-gray-400 border border-indigo-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
            rows="4"
          />
        </div>

        {/* Consejero IA */}
        <div className="mt-8 bg-gradient-to-br from-teal-900/60 to-cyan-950/60 rounded-2xl p-8 border border-teal-700/50 text-center">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Sparkles className="w-6 h-6 text-yellow-300" /> Consejero Personal
          </h3>
          <p className="text-teal-200/80 mb-6">
            ¿Necesitas una chispa de inspiración? Pide un consejo basado en tu progreso y enfoque del día.
          </p>
          
          <button
            onClick={getConsejoFromAI}
            disabled={isLoadingConsejo}
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-full shadow-lg transition-all disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
          >
            {isLoadingConsejo ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Pensando...
              </>
            ) : (
              "Dame un consejo"
            )}
          </button>

          <AnimatePresence>
            {consejo && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-cyan-950/50 rounded-lg border border-cyan-800"
              >
                <p className="text-cyan-100 italic">"{consejo}"</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </motion.div>
    </main>
  );
}