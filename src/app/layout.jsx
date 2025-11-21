import "./globals.css";

export const metadata = {
  title: "SleepTech",
  description: "Mejora tu descanso con SleepTech 💤",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
