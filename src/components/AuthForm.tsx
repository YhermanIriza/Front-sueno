"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function AuthForm({ type }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    gender: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔵 LOGIN CON GOOGLE
  const handleGoogleLogin = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: "http://localhost:3000/dashboard" },
      });

      if (error) throw error;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🟢 SUBMIT NORMAL (LOGIN Y REGISTRO)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (type === "register") {
        if (formData.password !== formData.confirmPassword) {
          setError("Las contraseñas no coinciden.");
          setLoading(false);
          return;
        }

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name,
              age: formData.age,
              phone: formData.phone,
              gender: formData.gender,
            },
          },
        });

        if (signUpError) throw signUpError;

        if (data.user) {
          const { error: profileError } = await supabase.from("profiles").insert([
            {
              id: data.user.id,
              name: formData.name,
              age: parseInt(formData.age),
              phone: formData.phone,
              gender: formData.gender,
            },
          ]);

          if (profileError) throw profileError;
        }

        // Auto login después del registro
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (signInError) throw signInError;

        router.push("/dashboard");
      } else {
        // LOGIN NORMAL
        const { error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) throw error;

        await new Promise((resolve) => setTimeout(resolve, 500));

        router.push("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center border border-gray-200"
    >
      <h1 className="text-3xl font-bold text-sky-700 mb-6">
        {type === "login" ? "Iniciar Sesión" : "Crear Cuenta"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
        {type === "register" && (
          <>
            <input
              name="name"
              placeholder="Nombre completo"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
            />
            <input
              name="age"
              type="number"
              placeholder="Edad"
              value={formData.age}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
            />
            <input
              name="phone"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800"
            >
              <option value="">Seleccionar sexo</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
            </select>
          </>
        )}

        <input
          name="email"
          type="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          required
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
        />
        <input
          name="password"
          type="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          required
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
        />

        {type === "register" && (
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirmar contraseña"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 text-gray-800 placeholder-gray-400"
          />
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-sky-600 to-indigo-700 text-white font-semibold py-3 rounded-lg w-full flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl transition-all"
        >
          {loading
            ? "Procesando..."
            : type === "login"
            ? "Entrar"
            : "Registrarse"}
          <Send className="w-5 h-5 ml-1" />
        </motion.button>
      </form>

      {/* BOTÓN GOOGLE */}
      {type === "login" && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleGoogleLogin}
          className="bg-white text-gray-800 font-semibold py-3 rounded-lg w-full flex items-center justify-center gap-2 border border-gray-300 shadow mt-4 hover:shadow-lg transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google logo"
            className="w-5 h-5"
          />
          Iniciar sesión con Google
        </motion.button>
      )}

      <p className="mt-6 text-gray-600">
        {type === "login" ? (
          <>
            ¿No tienes cuenta?{" "}
            <Link
              href="/register"
              className="text-sky-600 font-semibold hover:underline"
            >
              Regístrate
            </Link>
          </>
        ) : (
          <>
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-sky-600 font-semibold hover:underline"
            >
              Inicia sesión
            </Link>
          </>
        )}
      </p>
    </motion.div>
  );
}

