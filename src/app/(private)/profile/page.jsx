"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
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
  AlertCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ProfilePage() {
  const router = useRouter();
  const { user: authUser, loading: authLoading, logout: authLogout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("profile");
  const [error, setError] = useState(null);

  // ✅ CARGAR PERFIL COMPLETO DESDE EL BACKEND
  useEffect(() => {
    const loadUserProfile = async () => {
      console.log('🔍 Profile - authLoading:', authLoading);
      console.log('🔍 Profile - authUser:', authUser);
      
      if (authLoading) {
        console.log('⏳ Esperando autenticación...');
        return;
      }

      if (!authUser) {
        console.log('❌ No hay usuario, redirigiendo a login');
        router.push("/login");
        return;
      }

      try {
        const token = localStorage.getItem('access_token');
        
        if (!token) {
          console.error('❌ No hay token disponible');
          router.push("/login");
          return;
        }
        
        console.log('🔍 Cargando perfil desde backend...');
        // 🔧 CORRECCIÓN: Cambiar de /api/user/profile a /api/auth/profile
        console.log('📍 URL:', `${API_URL}/api/auth/profile`);
        
        const response = await fetch(`${API_URL}/api/auth/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        console.log('📡 Response status:', response.status);
        console.log('📡 Response ok:', response.ok);

        if (!response.ok) {
          const errorText = await response.text();
          console.error('❌ Error response:', errorText);
          throw new Error(`Error ${response.status}: ${errorText}`);
        }

        const profileData = await response.json();
        
        console.log('✅ Perfil cargado desde backend:', profileData);
        console.log('📋 Campos recibidos:', Object.keys(profileData));

        // Construir objeto de usuario con todos los campos
        const info = {
          id: profileData.id || authUser.id,
          name: profileData.name || authUser.name || authUser.email?.split('@')[0] || "Usuario",
          age: profileData.age || "",
          email: profileData.email || authUser.email,
          phone: profileData.phone || "",
          gender: profileData.gender || "",
        };

        console.log('✅ userData configurado:', info);
        setUserData(info);
        setFormData(info);
        setError(null);
      } catch (err) {
        console.error('❌ Error cargando perfil:', err);
        setError(err.message);
        
        // Si falla, usar datos básicos del authUser
        const fallbackInfo = {
          id: authUser.id,
          name: authUser.name || authUser.email?.split('@')[0] || "Usuario",
          age: "",
          email: authUser.email,
          phone: "",
          gender: "",
        };
        
        setUserData(fallbackInfo);
        setFormData(fallbackInfo);
      } finally {
        setLoading(false);
      }
    };

    loadUserProfile();
  }, [authUser, authLoading, router]);

  // Cerrar sesión
  const handleLogout = async () => {
    await authLogout();
    router.push("/login");
  };

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ GUARDAR CAMBIOS EN EL BACKEND
  const handleSave = async () => {
    try {
      setMessage("");
      setError(null);
      const token = localStorage.getItem('access_token');

      if (!token) {
        throw new Error('No hay token de autenticación');
      }

      // Preparar datos para enviar (sin el email)
      const dataToSend = {
        name: formData.name || null,
        age: formData.age ? parseInt(formData.age) : null,
        phone: formData.phone || null,
        gender: formData.gender || null,
      };

      console.log('💾 Guardando cambios en backend...');
      console.log('📤 Datos a enviar:', dataToSend);
      // 🔧 CORRECCIÓN: Cambiar de /api/user/profile a /api/auth/profile
      console.log('📍 URL:', `${API_URL}/api/auth/profile`);

      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response ok:', response.ok);

      if (!response.ok) {
        let errorMessage = 'Error al actualizar perfil';
        try {
          const errorData = await response.json();
          console.error('❌ Error data:', errorData);
          errorMessage = errorData.detail || errorData.message || errorMessage;
        } catch (e) {
          const errorText = await response.text();
          console.error('❌ Error text:', errorText);
          errorMessage = errorText || errorMessage;
        }
        throw new Error(`${response.status}: ${errorMessage}`);
      }

      const result = await response.json();
      console.log('✅ Respuesta del servidor:', result);

      // ✅ CORRECCIÓN: Manejar la respuesta que tiene estructura {message, data}
      const updatedProfile = result.data || result;

      // Actualizar estado local con los datos actualizados
      const updatedData = {
        ...userData,
        name: updatedProfile.name || dataToSend.name || userData.name,
        age: updatedProfile.age || dataToSend.age || userData.age,
        phone: updatedProfile.phone || dataToSend.phone || userData.phone,
        gender: updatedProfile.gender || dataToSend.gender || userData.gender,
      };

      console.log('✅ Datos actualizados localmente:', updatedData);

      setUserData(updatedData);
      setFormData(updatedData);
      setIsEditing(false);
      setMessage("✅ Perfil actualizado correctamente.");
      
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error('❌ Error al actualizar:', err);
      const errorMsg = err.message || "Error desconocido";
      setMessage(`❌ ${errorMsg}`);
      setError(errorMsg);
      
      setTimeout(() => setMessage(""), 5000);
    }
  };

  if (authLoading || loading) {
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
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <p className="text-white text-xl mb-2">Error al cargar los datos del perfil</p>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            onClick={() => router.push("/login")}
            className="mt-4 px-6 py-3 bg-cyan-500 text-white rounded-xl"
          >
            Volver al login
          </button>
        </div>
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
                        value={formData.name || ""}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                        placeholder="Ingresa tu nombre"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Edad</label>
                        <input
                          name="age"
                          type="number"
                          value={formData.age || ""}
                          onChange={handleChange}
                          className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                          placeholder="Edad"
                          min="1"
                          max="120"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Género</label>
                        <select
                          name="gender"
                          value={formData.gender || ""}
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
                        value={formData.phone || ""}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl bg-slate-700/50 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                        placeholder="+57 300 123 4567"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email (no editable)</label>
                      <input
                        value={userData.email}
                        disabled
                        className="w-full p-4 rounded-xl bg-slate-700/30 border border-slate-600/50 text-gray-500 cursor-not-allowed"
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
                          setMessage("");
                          setError(null);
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
                    {message.includes("✅") ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    <span className="text-sm">{message}</span>
                  </motion.div>
                )}
              </div>

              {/* Logros y progreso */}
              <div className="space-y-6">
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