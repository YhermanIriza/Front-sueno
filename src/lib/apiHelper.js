// Helper para hacer peticiones autenticadas a tu backend

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Función helper para hacer peticiones autenticadas
 * @param {string} endpoint - Endpoint de la API (ejemplo: '/api/users/me')
 * @param {object} options - Opciones de fetch (method, body, etc.)
 * @returns {Promise<any>} - Respuesta de la API
 */
export async function fetchWithAuth(endpoint, options = {}) {
  const token = localStorage.getItem("access_token");

  if (!token) {
    throw new Error("No hay token de autenticación. Por favor, inicia sesión.");
  }

  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);

  // Si el token expiró o es inválido
  if (response.status === 401) {
    // Limpiar sesión
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_email");
    
    // Redirigir al login
    window.location.href = "/login";
    throw new Error("Sesión expirada. Por favor, inicia sesión nuevamente.");
  }

  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new Error(data.detail || `Error: ${response.status}`);
  }

  return data;
}

/**
 * Ejemplos de uso:
 * 
 * // GET
 * const userData = await fetchWithAuth('/api/users/me');
 * 
 * // POST
 * const newAppointment = await fetchWithAuth('/api/appointments', {
 *   method: 'POST',
 *   body: JSON.stringify({ date: '2024-01-15', time: '10:00' })
 * });
 * 
 * // PUT
 * const updated = await fetchWithAuth('/api/users/123', {
 *   method: 'PUT',
 *   body: JSON.stringify({ name: 'Nuevo nombre' })
 * });
 * 
 * // DELETE
 * await fetchWithAuth('/api/appointments/456', {
 *   method: 'DELETE'
 * });
 */