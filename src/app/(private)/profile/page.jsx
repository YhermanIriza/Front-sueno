"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Calendar,
  UserCircle2,
  Moon,
  LogOut,
  Edit,
  Save,
  X,
  Camera,
  Award,
  Target,
  TrendingUp,
  Settings,
  Shield,
  Bell,
  Lock,
  Sparkles,
  Check,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("profile"); // profile, stats, settings

  // 🔹 Obtener usuario y perfil desde Supabase
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error || !data?.user) {
          router.push("/login");
          return;
        }

        const user = data.user;

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (profileError) console.warn("⚠️ Perfil no encontrado:", profileError.message);

        const info = {
          id: user.id,
          name: profile?.name || "Usuario sin nombre",
          age: profile?.age || "",
          email: user.email,
          phone: profile?.phone || "",
          gender: profile?.gender || "",
        };

        setUserData(info);
        setFormData(info);
      } catch (err) {
        console.error("Error al cargar perfil:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  // 🔹 Cerrar sesión
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // 🔹 Manejar cambios en los inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Guardar cambios en Supabase
  const handleSave = async () => {
    try {
      setMessage("");
      const { error } = await supabase
        .from("profiles")
        .update({
          name: formData.name,
          age: formData.age,
          phone: formData.phone,
          gender: formData.gender,
        })
        .eq("id", userData.id);

      if (error) throw error;

      setUserData(formData);
      setIsEditing(false);
      setMessage("✅ Perfil actualizado correctamente.");
      
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("❌ Error al actualizar perfil: " + err.message);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Moon className="w-16 h-16 text-cyan-400" />
        </motion.div>
      </main>
    );
  }

  if (!userData) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        <p className="text-white text-xl">Error al cargar los datos del perfil.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 px-6 py-12">
      {/* Fondo con efectos */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header con avatar */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
            {/* Avatar con efecto */}
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 p-1">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                  <User className="w-16 h-16 text-cyan-400" />
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-0 right-0 p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg"
              >
                <Camera className="w-4 h-4 text-white" />
              </motion.button>
            </motion.div>

            {/* Info del usuario */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 mb-2">
                {userData.name}
              </h1>
              <p className="text-gray-400 text-lg mb-4">{userData.email}</p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                  <span className="text-green-400 font-semibold text-sm">✓ Verificado</span>
                </div>
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
                  <span className="text-purple-400 font-semibold text-sm">⭐ Miembro desde 2024</span>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/30 flex items-center gap-2"
              >
                <Edit className="w-5 h-5" />
                Editar
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-6 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/30 transition flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Salir
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 p-2 rounded-2xl bg-slate-800/50 backdrop-blur w-fit mx-auto">
          {[
            { id: "profile", label: "Perfil", icon: User },
            { id: "stats", label: "Estadísticas", icon: TrendingUp },
            { id: "settings", label: "Configuración", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Contenido según tab activo */}
        <AnimatePresence mode="wait">
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid lg:grid-cols-2 gap-6"
            >
              {/* Información personal */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <UserCircle2 className="w-7 h-7 text-cyan-400" />
                  Información Personal
                </h2>

                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Nombre completo</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Edad</label>
                        <input
                          name="age"
                          type="number"
                          value={formData.age}
                          onChange={handleChange}
                          className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Género</label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                        >
                          <option value="">Seleccionar</option>
                          <option value="Masculino">Masculino</option>
                          <option value="Femenino">Femenino</option>
                          <option value="Otro">Otro</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Teléfono</label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSave}
                        className="flex-1 p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold shadow-lg flex items-center justify-center gap-2"
                      >
                        <Save className="w-5 h-5" />
                        Guardar cambios
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setIsEditing(false);
                          setFormData(userData);
                        }}
                        className="flex-1 p-4 rounded-xl bg-slate-700/50 text-gray-300 font-semibold hover:bg-slate-700 transition flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Cancelar
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      { icon: User, label: "Nombre", value: userData.name },
                      { icon: Calendar, label: "Edad", value: userData.age || "No especificado" },
                      { icon: Mail, label: "Correo", value: userData.email },
                      { icon: Phone, label: "Teléfono", value: userData.phone || "No especificado" },
                      { icon: UserCircle2, label: "Género", value: userData.gender || "No especificado" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-slate-700/30 border border-slate-600/30 hover:border-cyan-500/30 transition"
                      >
                        <div className="p-2 rounded-lg bg-cyan-500/20">
                          <item.icon className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">{item.label}</p>
                          <p className="text-white font-semibold">{item.value}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-4 rounded-xl flex items-center gap-2 ${
                      message.includes("✅")
                        ? "bg-green-500/20 border border-green-500/30 text-green-400"
                        : "bg-red-500/20 border border-red-500/30 text-red-400"
                    }`}
                  >
                    {message.includes("✅") ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    {message}
                  </motion.div>
                )}
              </div>

              {/* Logros y progreso */}
              <div className="space-y-6">
                {/* Logros */}
                <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Award className="w-7 h-7 text-yellow-400" />
                    Logros Desbloqueados
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Target, label: "Primer Hábito", color: "from-green-500 to-emerald-500" },
                      { icon: Moon, label: "Semana Completa", color: "from-blue-500 to-cyan-500" },
                      { icon: Sparkles, label: "Racha de 7", color: "from-purple-500 to-pink-500" },
                      { icon: TrendingUp, label: "Mejora Continua", color: "from-orange-500 to-red-500" },
                    ].map((achievement, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        className="p-4 rounded-2xl bg-slate-700/30 border border-slate-600/30 text-center"
                      >
                        <div className={`mx-auto w-12 h-12 rounded-xl bg-gradient-to-br ${achievement.color} p-3 mb-3`}>
                          <achievement.icon className="w-full h-full text-white" />
                        </div>
                        <p className="text-white font-semibold text-sm">{achievement.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Actividad reciente */}
                <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <TrendingUp className="w-7 h-7 text-cyan-400" />
                    Actividad Reciente
                  </h2>
                  <div className="space-y-3">
                    {[
                      { action: "Completó 5 hábitos", time: "Hace 2 horas", color: "green" },
                      { action: "Actualizó su perfil", time: "Hace 1 día", color: "blue" },
                      { action: "Nueva racha de 3 días", time: "Hace 3 días", color: "purple" },
                    ].map((activity, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-700/30"
                      >
                        <div className={`w-2 h-2 rounded-full bg-${activity.color}-400`} />
                        <div className="flex-1">
                          <p className="text-white text-sm">{activity.action}</p>
                          <p className="text-gray-500 text-xs">{activity.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "stats" && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {[
                { icon: Moon, label: "Horas de sueño promedio", value: "7.5h", color: "from-blue-500 to-cyan-500" },
                { icon: Target, label: "Hábitos completados", value: "142", color: "from-green-500 to-emerald-500" },
                { icon: Award, label: "Racha actual", value: "12 días", color: "from-orange-500 to-red-500" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl text-center"
                >
                  <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} p-4 mb-4`}>
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                  <p className="text-4xl font-black text-white">{stat.value}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl max-w-2xl mx-auto"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Configuración de la cuenta</h2>
              <div className="space-y-4">
                {[
                  { icon: Bell, label: "Notificaciones", description: "Gestiona tus alertas" },
                  { icon: Lock, label: "Privacidad", description: "Controla quién ve tu información" },
                  { icon: Shield, label: "Seguridad", description: "Cambia tu contraseña" },
                ].map((setting, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ x: 5 }}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-slate-700/30 border border-slate-600/30 hover:border-cyan-500/30 transition text-left"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/20">
                      <setting.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{setting.label}</p>
                      <p className="text-gray-400 text-sm">{setting.description}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}