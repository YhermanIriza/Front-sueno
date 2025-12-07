import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: "SleepTech",
  description: "Mejora tu descanso con SleepTech 💤",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {/* Envolvemos toda la aplicación con el AuthProvider
            para que el contexto esté disponible globalmente. */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
