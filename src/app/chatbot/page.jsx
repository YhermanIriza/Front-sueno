"use client";

import { useState } from "react";

export default function ChatbotPage() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/api/chatbot/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: message }),
      });

      const data = await res.json();
      setResponse(data.response);
    } catch (error) {
      console.error(error);
      setResponse("Error al conectar con el chatbot");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Chatbot de Sueño</h1>

      <textarea
        rows="3"
        style={{ width: "100%", padding: 10 }}
        placeholder="Escribe tu mensaje..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={sendMessage}
        style={{ marginTop: 10, padding: "10px 20px" }}
      >
        Enviar
      </button>

      {response && (
        <div
          style={{
            marginTop: 20,
            padding: 15,
            background: "#f2f2f2",
            borderRadius: 8,
          }}
        >
          <strong>Respuesta del chatbot:</strong>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}
