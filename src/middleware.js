import { NextResponse } from "next/server";

export function middleware(req) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get("access_token")?.value;

  console.log("🔒 Middleware ejecutado para:", url.pathname);
  console.log("🍪 Token en cookie:", !!token);

  // Rutas protegidas
  if (url.pathname.startsWith("/dashboard")) {
    if (!token) {
      console.log("❌ No hay token, redirigiendo a /login");
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
    console.log("✅ Token válido, permitiendo acceso");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};