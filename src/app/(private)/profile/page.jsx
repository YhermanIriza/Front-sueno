"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";
import { motion } from "framer-motion";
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
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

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
    } catch (err) {
      setMessage("❌ Error al actualizar perfil: " + err.message);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-500 via-blue-500 to-indigo-600 text-white">
        <p className="text-xl animate-pulse">Cargando perfil...</p>
      </main>
    );
  }

  if (!userData) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-600 to-indigo-700 text-white">
        <p>Error al cargar los datos del perfil.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-sky-500 via-blue-500 to-indigo-600 text-white px-6 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-white/40 text-gray-800"
      >
        {/* Encabezado */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-r from-sky-400 to-indigo-500 p-[2px] rounded-full mb-5">
            <div className="bg-white rounded-full p-4">
              <User className="w-12 h-12 text-sky-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-sky-700">
            ¡Hola, {userData.name.split(" ")[0]}!
          </h2>
          <p className="text-gray-600 text-center">
            Este es tu espacio personal dentro de{" "}
            <span className="font-semibold text-sky-600">SleepTech</span>
          </p>
        </div>

        {/* Información o formulario editable */}
        {isEditing ? (
          <div className="flex flex-col gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nombre completo"
              className="border border-gray-300 p-3 rounded-lg w-full"
            />
            <input
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              placeholder="Edad"
              className="border border-gray-300 p-3 rounded-lg w-full"
            />
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Teléfono"
              className="border border-gray-300 p-3 rounded-lg w-full"
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg w-full"
            >
              <option value="">Seleccionar sexo</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
            </select>

            <div className="flex gap-3 mt-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" /> Guardar
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" /> Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div className="text-left space-y-4 mb-6">
            {[
              { icon: <User className="w-5 h-5 text-sky-600" />, label: "Nombre", value: userData.name },
              { icon: <Calendar className="w-5 h-5 text-sky-600" />, label: "Edad", value: userData.age },
              { icon: <Mail className="w-5 h-5 text-sky-600" />, label: "Correo", value: userData.email },
              { icon: <Phone className="w-5 h-5 text-sky-600" />, label: "Teléfono", value: userData.phone },
              { icon: <UserCircle2 className="w-5 h-5 text-sky-600" />, label: "Sexo", value: userData.gender },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 bg-sky-50 p-3 rounded-xl shadow-sm hover:shadow-md transition"
              >
                {item.icon}
                <p>
                  <strong>{item.label}:</strong> {item.value}
                </p>
              </motion.div>
            ))}

            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <Edit className="w-5 h-5" /> Editar perfil
            </button>
          </div>
        )}

        {message && (
          <p className="text-center text-sm mt-2 text-gray-700">{message}</p>
        )}

        {/* Botón de cerrar sesión */}
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
        >
          <LogOut className="w-5 h-5" /> Cerrar sesión
        </button>

        <p className="text-gray-500 italic text-center text-sm mt-4">
          🌙 Cuida tu bienestar y controla tu descanso con{" "}
          <span className="text-sky-600 font-semibold">SleepTech</span>.
        </p>
      </motion.div>

      {/* Decoración inferior */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.8 }}
        className="mt-10"
      >
        <Moon className="w-10 h-10 text-yellow-200 animate-pulse" />
      </motion.div>
    </main>
  );
}
