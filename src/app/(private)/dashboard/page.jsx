"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Smartphone,
  BedDouble,
  Coffee,
  Moon,
  Sun,
  Target,
  Award,
  ChevronRight,
  Calendar,
  LogOut,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function DashboardPage() {
  const router = useRouter();
  const { user: authUser, loading: authLoading, getToken, logout } = useAuth();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Función helper para hacer peticiones autenticadas
  const fetchWithAuth = async (endpoint) => {
    const token = getToken();
    
    if (!token) {
      throw new Error("No hay token de autenticación");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      throw new Error("Sesión expirada. Por favor, inicia sesión nuevamente.");
    }

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
      throw new Error(data.detail || `Error: ${response.status}`);
    }

    return data;
  };

  const loadUserData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // 🔧 CORRECCIÓN: Cambiar de /api/user/profile a /api/auth/profile
      const profile = await fetchWithAuth("/api/auth/profile");
      setUserProfile(profile);
      
      console.log("✅ Perfil de usuario cargado:", profile);
    } catch (err) {
      console.error("Error cargando datos:", err);
      setError(err.message);
      
      if (err.message.includes("sesión") || err.message.includes("token")) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }, [getToken, logout]);

  useEffect(() => {
    if (authLoading) return;
    
    if (!authUser) {
      router.push("/login");
      return;
    }
    
    loadUserData();
  }, [authUser, authLoading, loadUserData, router]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Moon className="w-16 h-16 text-cyan-400" />
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <div className="bg-red-500/10 border border-red-500/50 text-red-300 px-8 py-6 rounded-2xl backdrop-blur max-w-md">
          <p className="font-semibold text-lg mb-2">Error</p>
          <p>{error}</p>
          <button
            onClick={() => {
              setError(null);
              loadUserData();
            }}
            className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!authUser) return null;

  // Nombre visible - usa el nombre del perfil o el email
  const displayName = userProfile?.name || authUser.email?.split("@")[0] || "Usuario";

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
      description:
        "Monitorea tu tiempo de pantalla y recibe insights personalizados con IA.",
      path: "/control-pantalla",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: BedDouble,
      title: "Rutinas Nocturnas",
      description:
        "Crea rituales relajantes que preparen tu cuerpo para un descanso profundo.",
      path: "/desconexion",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Coffee,
      title: "Hábitos Diurnos",
      description:
        "Optimiza tus días para mejorar tus noches con hábitos científicos.",
      path: "/habitos",
      color: "from-violet-500 to-purple-600",
    },
  ];

  // Logros de ejemplo (puedes crear endpoints para esto después)
  const achievementsList = [
    {
      id: "first_habit",
      title: "Primer Paso",
      description: "Completaste tu primer hábito",
      isUnlocked: false,
      icon: Target,
      progress: 0,
    },
    {
      id: "streak_7",
      title: "Racha de 7 días",
      description: "7 días consecutivos",
      isUnlocked: false,
      icon: Calendar,
      progress: 0,
    },
    {
      id: "early_bird",
      title: "Madrugador",
      description: "Despertó temprano 5 veces",
      isUnlocked: false,
      icon: Sun,
      progress: 0,
    },
    {
      id: "sleep_master",
      title: "Maestro del Sueño",
      description: "30 días completando hábitos",
      isUnlocked: false,
      icon: Award,
      progress: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
      {/* Botón de Logout */}
      <div className="absolute top-6 right-6 z-50">
        
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-20 py-20 overflow-hidden">
        {/* Colores animados */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-cyan-400 font-semibold text-lg mb-3">
                {getGreeting()}
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200">
                  {displayName}
                </span>
                <span className="block mt-2 text-4xl md:text-5xl text-white">
                  Tu viaje hacia el descanso perfecto
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-gray-300 max-w-xl leading-relaxed"
            >
              Cada noche es una nueva oportunidad para mejorar. Dormir mejor es
              transformar tu vida.
            </motion.p>

            {/* Información del perfil */}
            {userProfile && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
              >
                
                
              </motion.div>
            )}
          </div>

          {/* Imagen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative"
          >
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

      {/* Herramientas */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Herramientas de{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                Transformación
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Elige tu ruta hacia un mejor descanso
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {tools.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  onClick={() => router.push(tool.path)}
                  className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-white/10 rounded-3xl p-8 cursor-pointer overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {tool.description}
                  </p>

                  <div className="flex items-center text-cyan-400 font-semibold group-hover:translate-x-2 transition-transform">
                    Explorar <ChevronRight className="ml-2 w-5 h-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Logros */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Tus{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
                Logros
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Celebra tu evolución</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievementsList.map((achievement, idx) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative p-6 rounded-2xl border backdrop-blur ${
                    achievement.isUnlocked
                      ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/50"
                      : "bg-slate-800/50 border-white/10"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      achievement.isUnlocked
                        ? "bg-gradient-to-br from-yellow-500 to-orange-500"
                        : "bg-slate-700"
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3
                    className={`font-bold text-lg mb-2 ${
                      achievement.isUnlocked
                        ? "text-yellow-300"
                        : "text-gray-400"
                    }`}
                  >
                    {achievement.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    {achievement.description}
                  </p>

                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${achievement.progress}%`,
                      }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full ${
                        achievement.isUnlocked
                          ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                          : "bg-slate-600"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="py-12 text-center border-t border-white/5">
        <p className="text-gray-500">
          © {new Date().getFullYear()} SueñoApp · Tu descanso, nuestra misión 💤
        </p>
      </footer>
    </div>
  );
}