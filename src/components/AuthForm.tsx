"use client";

import React, { useState } from "react"; // 💡 Corregido: 'useState' ya estaba importado
import Link from "next/link";
import { useRouter } from "next/navigation"; // 💡 Movido para consistencia
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { useAuth } from "@/context/AuthContext";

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
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth(); // ✅ 2. Obtener la función de login del contexto

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔵 LOGIN CON GOOGLE
  const handleGoogleLogin = async () => {
    // 💡 NOTA: La lógica de Supabase que causaba el bucle ha sido eliminada.
    // Para que el login con Google funcione, primero se debe implementar
    // el flujo OAuth2 en el backend (FastAPI). Una vez hecho, esta función
    // deberá redirigir al endpoint correspondiente de tu API.
    setError("El inicio de sesión con Google no está disponible en este momento.");
  };

  // 🟢 SUBMIT NORMAL (LOGIN Y REGISTRO)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    // Validar que reCAPTCHA fue completado
    if (!recaptchaToken) {
      setError("Por favor, completa la verificación de reCAPTCHA.");
      setLoading(false);
      return;
    }

    try {
      if (type === "register") {
        if (formData.password !== formData.confirmPassword) {
          setError("Las contraseñas no coinciden.");
          setLoading(false);
          return;
        }

        // ⏪ RE-CORRECCIÓN: Se restaura el prefijo "/api" según la estructura probable del backend.
        // Por favor, verifica la ruta exacta en la documentación /docs de tu API.
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.name,
                age: parseInt(formData.age, 10),
                email: formData.email,
                phone: formData.phone,
                gender: formData.gender,
                password: formData.password,
                recaptcha_token: recaptchaToken,
                role_id: 2, // ✨ AÑADIDO: Campo requerido por el backend.
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Error al registrar el usuario.");
        }

        // Si el registro es exitoso, muestra un mensaje y redirige al login
        setMessage("¡Registro exitoso! Serás redirigido para iniciar sesión...");
        setTimeout(() => {
          router.push("/login");
        }, 2000); // Redirige después de 2 segundos

      } else {
        // ❌ Lógica anterior de Supabase eliminada.
        // ✅ NUEVA LÓGICA: Llamada a tu API de FastAPI para login.
        // ⏪ RE-CORRECCIÓN: Se restaura el prefijo "/api" para el login.
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: formData.email,
                password: formData.password,
                recaptcha_token: recaptchaToken,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            // Si la API devuelve un error (401, 422, etc.)
            throw new Error(data.detail || "Error al iniciar sesión.");
        }

        // ✅ 3. Usar la función de login del contexto
        login(data.access_token, data.role);
      }
    } catch (err) {
      // Muestra el mensaje de error de la API
      setError(err.message || "Ocurrió un error inesperado.");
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

        {/* Componente ReCAPTCHA */}
        <div className="flex justify-center my-2">
          <ReCAPTCHA
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY} // Debes añadir esta variable a tu .env.local
            onChange={(token) => setRecaptchaToken(token)}
            onExpired={() => setRecaptchaToken(null)}
          />
        </div>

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
          onClick={handleGoogleLogin}
          type="button" // 💡 Cambiado a 'button' para evitar que envíe el formulario.
          className="bg-gray-200 text-gray-500 cursor-not-allowed font-semibold py-3 rounded-lg w-full flex items-center justify-center gap-2 border border-gray-300 shadow mt-4 transition-all"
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

      {/* 💡 Sugerencia: Añadir enlace para recuperar contraseña */}
      {type === "login" && (
        <div className="mt-4 text-sm">
          <Link href="/forgot-password" className="text-gray-500 hover:text-sky-600 hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      )}
    </motion.div>
  );
}
