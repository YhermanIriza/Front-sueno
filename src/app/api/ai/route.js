import { NextResponse } from 'next/server';

/**
 * Proxy API para comunicarse con el backend FastAPI
 * Endpoint: POST /api/ai
 * 
 * Este endpoint recibe mensajes del frontend y los envía al chatbot de FastAPI
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    // Validar que venga el prompt
    if (!prompt || !prompt.trim()) {
      return NextResponse.json(
        { error: 'El campo "prompt" es requerido' },
        { status: 400 }
      );
    }

    // URL del backend FastAPI
    const backendURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    
    console.log('📤 Enviando mensaje al chatbot de FastAPI...', backendURL);
    console.log('📝 Prompt:', prompt.substring(0, 50) + '...');
    
    // Llamar al endpoint del chatbot en FastAPI
    // Tu backend espera: { prompt: "texto" }
    const response = await fetch(`${backendURL}/api/chatbot/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt  // ✅ Tu backend espera "prompt"
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Error del backend:', errorData);
      return NextResponse.json(
        { error: errorData.detail || 'Error en el servidor FastAPI' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    console.log('✅ Respuesta recibida del chatbot');

    // Tu backend devuelve: { response: "texto" }
    return NextResponse.json({
      text: data.response || 'Sin respuesta'
    });

  } catch (error) {
    console.error('❌ Error en /api/ai:', error.message);
    return NextResponse.json(
      { error: 'Error interno del servidor', details: error.message },
      { status: 500 }
    );
  }
}