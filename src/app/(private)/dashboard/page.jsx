"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../../../lib/auth";
import Image from "next/image";
import { motion } from "framer-motion";
import { Moon, Smartphone, Sun, BedDouble, Brain, Coffee } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  // ✅ Obtener usuario autenticado
  useEffect(() => {
    async function fetchUser() {
      const currentUser = await getCurrentUser();
      if (!currentUser) {
        router.push("/login");
      } else {
        // 🔹 Si el usuario tiene metadata (nombre personalizado), lo agregamos
        const name =
          currentUser.user_metadata?.name ||
          currentUser.user_metadata?.full_name ||
          currentUser.user_metadata?.username ||
          "Usuario";
        setUser({ ...currentUser, name });
      }
    }
    fetchUser();
  }, [router]);

  if (!user) return null; // Evita mostrar contenido antes de tener el usuario

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-indigo-100 text-gray-800 overflow-x-hidden">
      {/* 🔹 Sección Hero */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-16 bg-gradient-to-r from-sky-500 to-indigo-600 text-white">
        <div className="md:w-1/2 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-6xl font-bold leading-tight"
          >
            Bienvenido, {user.name}! 🌙
          </motion.h1>
          <p className="text-lg text-blue-100 max-w-md">
            Tu viaje hacia un descanso más saludable comienza aquí.  
            Explora hábitos, consejos y métricas para mejorar tu higiene del sueño.
          </p>
        </div>

        {/* 🔹 Imagen destacada */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 md:mt-0 md:w-1/2 flex justify-center"
        >
          <Image
            src="/images/cama.png"
            alt="Descanso"
            width={550}
            height={550}
            className="rounded-3xl drop-shadow-3xl"
            priority
          />
        </motion.div>
      </section>

      {/* 🔹 Nueva sección: Soluciones a la problemática */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-sky-700 mb-10">
          Mejora tu bienestar y combate los efectos del exceso de pantallas 💤
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {/* 🔸 Control del uso de pantallas */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/control-pantalla")}
            className="cursor-pointer p-8 bg-sky-50 rounded-3xl shadow-md border border-sky-100 hover:shadow-lg transition-all"
          >
            <Smartphone className="mx-auto w-10 h-10 text-sky-600 mb-3" />
            <h3 className="font-semibold text-lg text-sky-700 mb-2">
              Controla tu tiempo de pantalla
            </h3>
            <p className="text-gray-600">
              Establece límites diarios para el uso de dispositivos.  
              Reduce el uso de pantallas al menos una hora antes de dormir para mejorar la calidad del sueño.
            </p>
          </motion.div>

          {/* 🔸 Filtra el contenido nocturno */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/contenido")}
            className="cursor-pointer p-8 bg-indigo-50 rounded-3xl shadow-md border border-indigo-100 hover:shadow-lg transition-all"
          >
            <Brain className="mx-auto w-10 h-10 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-lg text-indigo-700 mb-2">
              Cuida el contenido que consumes
            </h3>
            <p className="text-gray-600">
              Evita videos, noticias o redes sociales que te generen ansiedad o sobreestimulación mental antes de dormir.
            </p>
          </motion.div>

          {/* 🔸 Rutina de desconexión */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/desconexion")}
            className="cursor-pointer p-8 bg-amber-50 rounded-3xl shadow-md border border-amber-100 hover:shadow-lg transition-all"
          >
            <BedDouble className="mx-auto w-10 h-10 text-amber-600 mb-3" />
            <h3 className="font-semibold text-lg text-amber-700 mb-2">
              Crea una rutina de desconexión
            </h3>
            <p className="text-gray-600">
              Sustituye las pantallas por lecturas suaves, música relajante o meditación 30 minutos antes de dormir.
            </p>
          </motion.div>

          {/* 🔸 Entorno saludable */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/ambiente")}
            className="cursor-pointer p-8 bg-emerald-50 rounded-3xl shadow-md border border-emerald-100 hover:shadow-lg transition-all"
          >
            <Moon className="mx-auto w-10 h-10 text-emerald-600 mb-3" />
            <h3 className="font-semibold text-lg text-emerald-700 mb-2">
              Mejora tu entorno de descanso
            </h3>
            <p className="text-gray-600">
              Mantén tu habitación oscura, silenciosa y fresca.  
              Apaga las luces intensas y evita tener el celular cerca de la cama.
            </p>
          </motion.div>

          {/* 🔸 Horarios regulares */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/horarios")}
            className="cursor-pointer p-8 bg-purple-50 rounded-3xl shadow-md border border-purple-100 hover:shadow-lg transition-all"
          >
            <Sun className="mx-auto w-10 h-10 text-purple-600 mb-3" />
            <h3 className="font-semibold text-lg text-purple-700 mb-2">
              Mantén horarios regulares
            </h3>
            <p className="text-gray-600">
              Dormir y despertar a la misma hora regula tu reloj biológico  
              y reduce el impacto negativo del uso nocturno de pantallas.
            </p>
          </motion.div>

          {/* 🔸 Hábitos diurnos saludables */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/habitos")}
            className="cursor-pointer p-8 bg-pink-50 rounded-3xl shadow-md border border-pink-100 hover:shadow-lg transition-all"
          >
            <Coffee className="mx-auto w-10 h-10 text-pink-600 mb-3" />
            <h3 className="font-semibold text-lg text-pink-700 mb-2">
              Adopta hábitos diurnos saludables
            </h3>
            <p className="text-gray-600">
              Practica ejercicio, aliméntate bien y limita el consumo de cafeína.  
              Estos hábitos fortalecen tu higiene del sueño y bienestar general.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 🔹 Sección final */}
      <section className="py-24 bg-gradient-to-r from-sky-100 to-indigo-200 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-sky-700 mb-4">🌟 Consejo del Día</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Desconéctate del mundo digital antes de dormir.  
            Tu mente y tu cuerpo lo agradecerán con un descanso más profundo y reparador.
          </p>
        </motion.div>
      </section>

      {/* 🔹 Footer */}
      <footer className="py-10 bg-sky-700 text-white text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} SleepTech · Promoviendo hábitos saludables para un mejor descanso 💤
        </p>
      </footer>
    </main>
  );
}
