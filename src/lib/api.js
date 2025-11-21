const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch(endpoint, data = {}, method = "POST") {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json"
    },
    body: method !== "GET" ? JSON.stringify(data) : null
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }

  return res.json();
}
