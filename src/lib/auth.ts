// src/lib/auth.js
import { supabase } from "./supabaseClient";

// ✅ Retorna el usuario actual autenticado
export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  return user;
}

// ✅ Cierra la sesión
export async function logoutUser() {
  await supabase.auth.signOut();
}
