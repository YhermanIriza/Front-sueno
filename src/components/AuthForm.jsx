"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from "@/context/AuthContext";

function AuthFormContent({ type }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: "",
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

  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError("");
      
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("🔍 Datos de Google:", decoded);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/google-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          google_token: credentialResponse.credential,
          email: decoded.email,
          name: decoded.name,
          google_id: decoded.sub,
        }),
      });

      let data = null;
      const contentType = response.headers.get("content-type");
      
      if (contentType && contentType.includes("application/json")) {
        const text = await response.text();
        if (text) {
          data = JSON.parse(text);
        }
      } else {
        const text = await response.text();
        console.error("❌ Respuesta no es JSON:", text);
      }

      console.log("🔍 Status HTTP:", response.status);
      console.log("🔍 Respuesta del backend:", data);

      if (!response.ok) {
        const errorMessage = data?.detail || data?.message || `Error del servidor (${response.status})`;
        throw new Error(errorMessage);
      }

      if (!data || !data.access_token) {
        throw new Error("El servidor no devolvió un token válido");
      }

      setMessage("¡Inicio de sesión exitoso con Google! Redirigiendo...");
      login(data.access_token, data.role, decoded.email);
      
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
      
    } catch (err) {
      console.error("❌ Error con Google Login:", err);
      setError(err.message || "Error al iniciar sesión con Google");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Error al iniciar sesión con Google. Intenta de nuevo.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (!recaptchaToken) {
      setError("Por favor, completa la verificación de reCAPTCHA.");
      setLoading(false);
      return;
    }

    try {
      if (type === "register") {
        // REGISTRO
        if (formData.password !== formData.confirmPassword) {
          setError("Las contraseñas no coinciden.");
          setLoading(false);
          return;
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: formData.full_name,
            age: parseInt(formData.age, 10),
            email: formData.email,
            phone: formData.phone,
            gender: formData.gender,
            password: formData.password,
            recaptcha_token: recaptchaToken,
            role_id: 2,
          }),
        });

        const text = await response.text();
        const data = text ? JSON.parse(text) : {};

        if (!response.ok) {
          throw new Error(data.detail || "Error al registrar el usuario.");
        }

        setMessage("¡Registro exitoso! Iniciando sesión automáticamente...");

        if (data.access_token) {
          login(data.access_token, data.role || "user", formData.email);
          
          setTimeout(() => {
            router.push("/dashboard");
          }, 1500);
        } else {
          // Login automático después del registro
          try {
            const loginResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: formData.email,
                password: formData.password,
                recaptcha_token: recaptchaToken,
              }),
            });

            const loginText = await loginResponse.text();
            const loginData = loginText ? JSON.parse(loginText) : {};

            if (loginResponse.ok && loginData.access_token) {
              login(loginData.access_token, loginData.role || "user", formData.email);
              
              setTimeout(() => {
                router.push("/dashboard");
              }, 1500);
            } else {
              setTimeout(() => {
                router.push("/login");
              }, 2000);
            }
          } catch (loginError) {
            console.error("Error en login automático:", loginError);
            setTimeout(() => {
              router.push("/login");
            }, 2000);
          }
        }

      } else {
        // LOGIN
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password,
            recaptcha_token: recaptchaToken,
          }),
        });

        const text = await response.text();
        const data = text ? JSON.parse(text) : {};

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Email o contraseña incorrectos.");
          }
          throw new Error(data.detail || "Error al iniciar sesión.");
        }

        console.log("🔍 Respuesta backend login:", data);

        if (!data.access_token) {
          throw new Error("El servidor no devolvió un token válido.");
        }

        setMessage("¡Inicio de sesión exitoso! Redirigiendo...");
        
        console.log("✅ Login exitoso, guardando token...");

        login(data.access_token, data.role, formData.email);
        
        setTimeout(() => {
          router.push("/dashboard");
        }, 1500);
      }
    } catch (err) {
      console.error("⚠️ Error en AuthForm:", err);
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
              name="full_name"
              placeholder="Nombre completo"
              value={formData.full_name}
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

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg text-sm">
            {message}
          </div>
        )}

        <div className="flex justify-center my-2">
          <ReCAPTCHA
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
            onChange={(token) => setRecaptchaToken(token)}
            onExpired={() => setRecaptchaToken(null)}
          />
        </div>

        <motion.button
          whileHover={{ scale: loading ? 1 : 1.05 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          type="submit"
          disabled={loading}
          className={`bg-gradient-to-r from-sky-600 to-indigo-700 text-white font-semibold py-3 rounded-lg w-full flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl transition-all ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Procesando...
            </>
          ) : (
            <>
              {type === "login" ? "Entrar" : "Registrarse"}
              <Send className="w-5 h-5 ml-1" />
            </>
          )}
        </motion.button>
      </form>

      {type === "login" && (
        <div className="mt-4">
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">O continúa con</span>
            </div>
          </div>
          
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
              logo_alignment="left"
            />
          </div>
        </div>
      )}

      <p className="mt-6 text-gray-600">
        {type === "login" ? (
          <>
            ¿No tienes cuenta?{" "}
            <Link href="/register" className="text-sky-600 font-semibold hover:underline">
              Regístrate
            </Link>
          </>
        ) : (
          <>
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-sky-600 font-semibold hover:underline">
              Inicia sesión
            </Link>
          </>
        )}
      </p>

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

export default function AuthForm({ type }) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <AuthFormContent type={type} />
    </GoogleOAuthProvider>
  );
}