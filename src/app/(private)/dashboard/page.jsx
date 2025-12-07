"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import { getUserStats, getTodayCompletedHabits, getUserAchievements } from "@/lib/statsService";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  BedDouble,
  Coffee,
  RefreshCw,
  Sparkles,
  Moon,
  Sun,
  TrendingUp,
  Target,
  Zap,
  Award,
  ChevronRight,
  Calendar,
  Clock,
  Activity,
} from "lucide-react";

// Componentes reutilizables (ToolCard, AchievementCard, StatCard, CircularProgress, InteractiveTip)
const ToolCard = ({ icon, title, description, path, color, router, index }) => {
  const Icon = icon;
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
      whileHover={{ y: -12, scale: 1.02, rotateY: 5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => router.push(path)}
      className="cursor-pointer relative group"
      style={{ perspective: "1000px" }}
    >
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
      
      <div className="relative p-8 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        <AnimatePresence>
          {isHovered && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1, 0],
                    x: Math.random() * 200 - 100,
                    y: Math.random() * 200 - 100,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, delay: i * 0.1 }}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{ top: '50%', left: '50%' }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <motion.div 
          className={`mb-6 p-4 rounded-2xl bg-gradient-to-br ${color} w-fit`}
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        <h3 className="font-bold text-2xl text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-300 transition-all">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>
        
        <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:text-cyan-300 transition-colors">
          <span>Explorar</span>
          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>

        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full" />
      </div>
    </motion.div>
  );
};

const AchievementCard = ({ title, description, isUnlocked, icon: Icon, progress }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`p-4 rounded-2xl border transition-all ${
        isUnlocked 
          ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30' 
          : 'bg-slate-800/50 border-slate-700/50'
      }`}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg ${isUnlocked ? 'bg-yellow-500/20' : 'bg-slate-700/50'}`}>
          <Icon className={`w-5 h-5 ${isUnlocked ? 'text-yellow-400' : 'text-gray-500'}`} />
        </div>
        <div className="flex-1">
          <h4 className={`font-semibold text-sm ${isUnlocked ? 'text-yellow-300' : 'text-gray-400'}`}>
            {title}
          </h4>
        </div>
      </div>
      <p className="text-xs text-gray-400 mb-2">{description}</p>
      {!isUnlocked && (
        <div className="w-full bg-slate-700 rounded-full h-1.5">
          <motion.div 
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      )}
    </motion.div>
  );
};

const StatCard = ({ icon: Icon, label, value, suffix, color }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseFloat(value);
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur border border-white/10"
    >
      <div className={`p-3 rounded-xl bg-gradient-to-br ${color} w-fit mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">
        {count}{suffix}
      </p>
    </motion.div>
  );
};

const CircularProgress = ({ progress }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-56 h-56">
      <svg className="w-full h-full transform -rotate-90">
        <circle cx="112" cy="112" r={radius} fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="16" />
        <motion.circle
          cx="112" cy="112" r={radius} fill="none" stroke="url(#progressGradient)" strokeWidth="16"
          strokeLinecap="round" strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-300"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          {progress}%
        </motion.span>
        <span className="text-gray-400 text-sm mt-2">Completado</span>
      </div>

      {progress === 100 && (
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              style={{ top: '50%', left: '50%' }}
              animate={{
                x: [0, Math.cos(i * Math.PI / 4) * 80],
                y: [0, Math.sin(i * Math.PI / 4) * 80],
                opacity: [1, 0],
                scale: [1, 0],
              }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2, delay: i * 0.1 }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

const InteractiveTip = () => {
  const consejos = [
    { text: "Crea un 'santuario de sueño': un dormitorio oscuro, silencioso y fresco.", icon: Moon },
    { text: "La luz del sol matutina es la señal más potente para tu reloj biológico.", icon: Sun },
    { text: "Evita comidas pesadas y alcohol antes de acostarte.", icon: Coffee },
    { text: "Si no puedes dormir después de 20 minutos, levántate y lee.", icon: Clock },
    { text: "La cafeína tiene una vida media de 5-6 horas. Planifica tu última taza.", icon: Activity },
    { text: "Escribir tus preocupaciones antes de dormir puede 'descargar' tu mente.", icon: Target },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const getNewTip = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % consejos.length);
      setIsAnimating(false);
    }, 300);
  };

  const CurrentIcon = consejos[currentIndex].icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative max-w-4xl mx-auto"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 blur-3xl rounded-full" />
      
      <div className="relative p-10 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mx-auto w-16 h-16 mb-6 p-4 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-orange-500/20 backdrop-blur"
          >
            <Sparkles className="w-full h-full text-yellow-300" />
          </motion.div>

          <h2 className="text-4xl font-black text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 mb-6">
            Píldora de Sabiduría
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="min-h-[140px] flex flex-col items-center justify-center"
            >
              <CurrentIcon className="w-10 h-10 text-cyan-400 mb-4" />
              <p className="text-gray-200 text-xl leading-relaxed text-center max-w-2xl">
                "{consejos[currentIndex].text}"
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 mt-8">
            {consejos.map((_, i) => (
              <motion.div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentIndex ? 'w-8 bg-cyan-400' : 'w-1.5 bg-gray-600'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <motion.button
            onClick={getNewTip}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 mx-auto flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold rounded-full shadow-lg shadow-cyan-500/30 transition-all"
          >
            <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
            Siguiente consejo
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default function DashboardPage() {
  const router = useRouter();
  const { user: authUser, loading: authLoading } = useAuth();
  const [displayUser, setDisplayUser] = useState(null);
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  const TOTAL_HABITS = 9;

  const loadUserData = useCallback(async (userId) => {
    try {
      setLoading(true);
      
      // Cargar estadísticas
      const userStats = await getUserStats(userId);
      setStats(userStats);

      // Cargar hábitos de hoy
      const todayHabits = await getTodayCompletedHabits(userId);
      const progressPercentage = TOTAL_HABITS > 0 ? Math.round((todayHabits.length / TOTAL_HABITS) * 100) : 0;
      setProgress(progressPercentage);

      // Cargar logros
      const achievements = await getUserAchievements(userId);
      setUnlockedAchievements(achievements);

    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchAndSetUser = async () => {
      if (authLoading) return;
      if (authUser) {
        try {
          const freshUser = await getCurrentUser();
          if (freshUser) {
            const meta = freshUser.user_metadata || {};
            const name =
              meta.full_name ||
              meta.name ||
              freshUser.email?.split("@")[0] ||
              "Usuario";
            setDisplayUser({ ...freshUser, name });
            
            // Cargar datos del usuario
            await loadUserData(freshUser.id);
          }
        } catch (error) {
          console.error("Error:", error);
          setDisplayUser({ ...authUser, name: "Usuario" });
        }
      }
    };
    fetchAndSetUser();
  }, [authUser, authLoading, loadUserData]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Buenos días";
    if (hour < 19) return "Buenas tardes";
    return "Buenas noches";
  };

  const tools = [
    {
      icon: Smartphone,
      title: "Control de Pantalla",
      description: "Monitorea tu tiempo de pantalla y recibe insights personalizados con IA.",
      path: "/control-pantalla",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: BedDouble,
      title: "Rutinas Nocturnas",
      description: "Crea rituales relajantes que preparen tu cuerpo para un descanso profundo.",
      path: "/desconexion",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Coffee,
      title: "Hábitos Diurnos",
      description: "Optimiza tus días para mejorar tus noches con hábitos científicamente probados.",
      path: "/habitos",
      color: "from-violet-500 to-purple-600",
    },
  ];

  const achievements = [
    { 
      id: "first_habit",
      title: "Primer Paso", 
      description: "Completó su primer hábito", 
      isUnlocked: unlockedAchievements.includes("first_habit"), 
      icon: Target, 
      progress: 100 
    },
    { 
      id: "streak_7",
      title: "Racha de 7 días", 
      description: "7 días consecutivos", 
      isUnlocked: unlockedAchievements.includes("streak_7") || (stats?.current_streak >= 7), 
      icon: Calendar, 
      progress: stats ? Math.min((stats.current_streak / 7) * 100, 100) : 0 
    },
    { 
      id: "early_bird",
      title: "Madrugador", 
      description: "Se despertó temprano 5 veces", 
      isUnlocked: unlockedAchievements.includes("early_bird"), 
      icon: Sun, 
      progress: 40 
    },
    { 
      id: "sleep_master",
      title: "Maestro del Sueño", 
      description: "Completó todos los hábitos durante 30 días", 
      isUnlocked: unlockedAchievements.includes("sleep_master"), 
      icon: Award, 
      progress: stats ? Math.min((stats.current_streak / 30) * 100, 100) : 0 
    },
  ];

  if (!displayUser || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
          <Moon className="w-16 h-16 text-cyan-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-20 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="text-cyan-400 font-semibold text-lg mb-3">{getGreeting()}</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200">
                  {displayUser.name}
                </span>
                <span className="block mt-2 text-4xl md:text-5xl text-white">Tu viaje hacia el descanso perfecto</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-gray-300 max-w-xl leading-relaxed"
            >
              Cada noche es una oportunidad para renovarte. Descubre el poder del sueño de calidad.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur">
                <p className="text-cyan-300 font-bold text-lg">{stats?.current_streak || 0} días de racha 🔥</p>
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur">
                <p className="text-purple-300 font-bold text-lg">{progress}% completado hoy</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl rounded-full" />
            <Image
              src="/images/cama.png"
              alt="Descanso profundo"
              width={600}
              height={600}
              className="relative rounded-3xl object-cover shadow-2xl"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-transparent to-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-300"
          >
            Tu Progreso Hoy
          </motion.h2>
          <p className="text-center text-gray-400 mb-16 text-lg">Cada hábito completado te acerca más a un descanso perfecto</p>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
              >
                <CircularProgress progress={progress} />
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatCard icon={TrendingUp} label="Racha actual" value={stats?.current_streak || 0} suffix=" días" color="from-orange-500 to-red-500" />
              <StatCard icon={Target} label="Hábitos hoy" value={Math.round((progress / 100) * TOTAL_HABITS)} suffix={`/${TOTAL_HABITS}`} color="from-cyan-500 to-blue-500" />
              <StatCard icon={Moon} label="Horas promedio" value={stats?.average_sleep_hours || 0} suffix=" h" color="from-indigo-500 to-purple-500" />
              <StatCard icon={Zap} label="Total completados" value={stats?.total_habits_completed || 0} suffix="" color="from-yellow-500 to-orange-500" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-4xl font-black text-white mb-12">
            🏆 Tus Logros
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <AchievementCard {...achievement} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-300"
          >
            Tu Kit de Descanso
          </motion.h2>
          <p className="text-center text-gray-400 mb-16 text-lg max-w-2xl mx-auto">
            Herramientas potenciadas con IA para transformar tu sueño
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <ToolCard key={tool.path} {...tool} router={router} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <InteractiveTip />
      </section>

      <footer className="py-12 text-center border-t border-white/5">
        <p className="text-gray-500">
          © {new Date().getFullYear()} SueñoApp · Tu descanso, nuestra misión 💤
        </p>
      </footer>
    </div>
  );
}