"use client";

import { useState, useRef, useEffect } from "react";
import html2pdf from "html2pdf.js";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Clock,
  Moon,
  BarChart3,
  Brain,
  Eye,
  Zap,
  Download,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Target,
  Calendar,
  Activity,
  Send,
  Plus,
  Trash2,
} from "lucide-react";

/*
  ControlPantallaPage - Versión completa "todo en uno"
  - Chat IA (requiere endpoint proxy /api/chatbot/ask)
  - Generación PDF (html2pdf.js)
  - Scoring 0-100 con barra animada
  - Seguimiento semanal (guardar entradas en estado)
  - Tarjetas informativas y diseño premium
  - Validaciones, loading states y accesibilidad
*/

export default function ControlPantallaPage() {
  // Inputs
  const [age, setAge] = useState("");
  const [screenTime, setScreenTime] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [deviceType, setDeviceType] = useState("phone");

  // Scoring & feedback
  const [score, setScore] = useState(0);
  const [scoreWidth, setScoreWidth] = useState("0%");
  const [scoreColor, setScoreColor] = useState("bg-green-500");
  const [feedback, setFeedback] = useState("");

  // Chat
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]); // {role:'user'|'assistant', content: ''}
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  // AI Report
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [aiReport, setAiReport] = useState(null);

  // Weekly tracking
  const [weeklyData, setWeeklyData] = useState([]); // [{day, hours, date}]

  // UI refs
  const reportRef = useRef(null);
  const chatListRef = useRef(null);
  const isInitialMount = useRef(true); // Ref para controlar el guardado inicial

  // Autoscroll chat
  useEffect(() => {
    if (chatListRef.current) {
      chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
    }
  }, [chatMessages, showChat]);

  // ---- PERSISTENCIA DE DATOS SEMANALES ----
  // Cargar datos desde localStorage al iniciar
  useEffect(() => {
    try {
      const savedData = localStorage.getItem("sueñoApp_weeklyData");
      if (savedData) {
        setWeeklyData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error("Error al cargar datos semanales desde localStorage:", error);
    }
  }, []); // Se ejecuta solo una vez al montar el componente

  // Guardar datos en localStorage cada vez que cambian
  useEffect(() => {
    // Evitamos guardar en el montaje inicial, ya que "weeklyData" es un array vacío
    // y podría sobreescribir los datos ya guardados antes de que se carguen.
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    try {
      localStorage.setItem("sueñoApp_weeklyData", JSON.stringify(weeklyData));
    } catch (error) {
      console.error("Error al guardar datos semanales en localStorage:", error);
    }
  }, [weeklyData]);

  // ---- VALIDATIONS ----
  const validInputs = () => {
    const years = Number(age);
    const hours = Number(screenTime);
    const sleep = Number(sleepHours);
    if (!years || years <= 0) return false;
    if (isNaN(hours) || hours < 0) return false;
    if (sleepHours !== "" && (isNaN(sleep) || sleep < 0)) return false;
    return true;
  };

  // ---- SCORING ALGORITHM ----
  const evaluateScore = () => {
    const hours = parseFloat(screenTime) || 0;
    const years = parseInt(age) || 0;
    const sleep = parseFloat(sleepHours);
    let calculatedScore = 100;
    let color = "bg-green-500";
    let message = "";

    // Age-specific base
    if (years < 2) {
      message = "🚫 Para menores de 2 años se recomienda evitar pantallas.";
      calculatedScore = 0;
      color = "bg-red-600";
    } else if (years <= 12) {
      if (hours <= 2) { calculatedScore = 92; color = "bg-green-500"; message = "👶 Excelente para la edad."; }
      else if (hours <= 4) { calculatedScore = 60; color = "bg-yellow-500"; message = "⚠️ Sobrepasado, reducir."; }
      else { calculatedScore = 30; color = "bg-red-500"; message = "🚫 Exceso de pantalla."; }
    } else if (years <= 18) {
      if (hours <= 2) { calculatedScore = 95; color = "bg-green-500"; message = "👍 Buen uso."; }
      else if (hours <= 4) { calculatedScore = 55; color = "bg-orange-500"; message = "⚠️ Moderar uso."; }
      else { calculatedScore = 25; color = "bg-red-600"; message = "🚫 Alto riesgo para sueño."; }
    } else {
      if (hours <= 3) { calculatedScore = 85; color = "bg-green-500"; message = "📱 Buen equilibrio."; }
      else if (hours <= 6) { calculatedScore = 50; color = "bg-yellow-500"; message = "⚠️ Considera pausas."; }
      else { calculatedScore = 20; color = "bg-red-500"; message = "🚫 Riesgo elevado."; }
    }

    // Adjust by device (phones at night are worse)
    if (deviceType === "phone" && hours > 1) calculatedScore = Math.max(0, calculatedScore - 5);

    // Sleep adjustment
    if (!isNaN(sleep)) {
      if (sleep < 6) { calculatedScore = Math.max(0, calculatedScore - 20); message += " ⚠️ Duermes poco."; }
      else if (sleep >= 7 && sleep <= 9) { calculatedScore = Math.min(100, calculatedScore + 5); message += " ✅ Buenas horas de sueño."; }
    }

    setScore(calculatedScore);
    setScoreWidth(`${calculatedScore}%`);
    setScoreColor(color);
    setFeedback(message);
  };

  // ---- WEEKLY TRACKING ----
  const addWeeklyEntry = () => {
    if (screenTime === "" || isNaN(Number(screenTime))) {
      alert("Ingresa las horas de pantalla antes de registrar.");
      return;
    }
    const date = new Date();
    const day = date.toLocaleDateString('es-CO', { weekday: 'short' });
    const newEntry = { day, hours: parseFloat(screenTime), date: date.toISOString() };
    setWeeklyData(prev => {
      const updated = [...prev, newEntry].slice(-7); // conservar últimos 7
      return updated;
    });
  };

  const clearWeekly = () => {
    if (!confirm("¿Limpiar registro semanal?")) return;
    setWeeklyData([]);
  };

  // ---- CHAT IA (CORREGIDO PARA GEMINI) ----
  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const txt = chatInput.trim();
    const userMsg = { role: "user", content: txt, id: Date.now() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      // Contexto con datos del usuario (si están)
      const context = validInputs()
        ? `Usuario de ${age} años, ${screenTime}h pantalla/día${sleepHours ? `, ${sleepHours}h sueño` : ''}.`
        : "";

      // ✅ CORRECCIÓN: Usar la ruta correcta del backend con Gemini
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot/ask`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}` // Si requiere auth
        },
        body: JSON.stringify({
          prompt: `${context}\nResponde breve (máx 150 palabras) y con pasos prácticos:\nUsuario: ${txt}`
        })
      });

      // ✅ Mejor manejo de errores
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error("❌ Error del servidor:", errorData);
        throw new Error(errorData.detail || `Error ${res.status}`);
      }

      const data = await res.json();
      console.log("✅ Respuesta del servidor:", data);

      // ✅ CORRECCIÓN: Gemini devuelve { response: "..." }
      const assistantMsg = { 
        role: "assistant", 
        content: data.response || "Lo siento, no pude responder.", 
        id: Date.now() + 1 
      };
      setChatMessages(prev => [...prev, assistantMsg]);

    } catch (err) {
      console.error("❌ Error en chat:", err);
      const errorMsg = {
        role: "assistant",
        content: `Error: ${err.message}. Por favor, intenta de nuevo.`,
        id: Date.now() + 2
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // send on Enter
  const handleChatKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  // ---- GENERAR INFORME IA (CORREGIDO PARA GEMINI) ----
  const generateAIReport = async () => {
    if (!validInputs()) {
      alert("Por favor completa edad y horas de pantalla correctamente antes de generar el informe.");
      return;
    }

    setIsGeneratingReport(true);
    try {
      // Preparar prompt con detalle para generar: análisis, riesgos, recomendaciones, plan 30d, métricas
      const prompt = `
Genera un informe profesional y estructurado sobre higiene del sueño y uso de pantallas.
Datos: edad ${age}, horas pantalla ${screenTime}, horas sueño ${sleepHours || 'no informado'}, dispositivo ${deviceType}.
Incluye:
1) Análisis del impacto actual (breve).
2) Riesgos específicos por edad.
3) 5-7 recomendaciones prácticas (puntos concretos).
4) Plan de acción de 30 días, dividido por semanas.
5) Métricas para medir progreso (4 métricas).
Formato: secciones con títulos, emojis, y texto claro.
`;

      // ✅ CORRECCIÓN: Usar la ruta correcta del backend
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot/ask`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}` // Si requiere auth
        },
        body: JSON.stringify({ prompt })
      });

      // ✅ Mejor manejo de errores
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error("❌ Error del servidor:", errorData);
        throw new Error(errorData.detail || `Error ${res.status}`);
      }

      const data = await res.json();
      console.log("✅ Respuesta del informe:", data);

      // ✅ CORRECCIÓN: Gemini devuelve { response: "..." }
      const text = data.response || "No se pudo generar el informe.";
      setAiReport(text);

      // Evaluar score antes de mostrar (para que informe incluya score)
      evaluateScore();

      // Opcional: añadir entrada al historial semanal cuando se genera informe
      addWeeklyEntry();
      
    } catch (err) {
      console.error("❌ Error generando informe:", err);
      alert(`No se pudo generar el informe IA: ${err.message}`);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // ---- EXPORTAR PDF (html2pdf) ----
  const exportPDF = () => {
    if (!reportRef.current) {
      alert("No hay informe para exportar. Genera el informe primero.");
      return;
    }

    // Opciones afinadas para A4
    const opt = {
      margin: 14,
      filename: `informe-higiene-digital-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(reportRef.current).save();
  };

  // ---- Helper: small SVG mini-graph for weekly data ----
  const WeeklyMiniChart = ({ data = [] }) => {
    const max = Math.max(6, ...data.map(d => d.hours));
    const width = 300, height = 80, pad = 6;
    const barW = (width - pad * 2) / Math.max(7, data.length);
    return (
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" className="rounded">
        <rect x="0" y="0" width={width} height={height} fill="transparent" />
        {data.map((d, i) => {
          const h = (d.hours / max) * (height - 20);
          const x = pad + i * barW;
          const y = height - h - 10;
          const color = d.hours <= 3 ? "#48BB78" : d.hours <= 6 ? "#F6C244" : "#F56565";
          return (
            <g key={i}>
              <rect x={x + 4} y={y} width={Math.max(6, barW - 8)} height={h} rx="4" fill={color} />
              <text x={x + (barW/2)} y={height - 2} fontSize="6" textAnchor="middle" fill="#cbd5e1">{d.day}</text>
            </g>
          );
        })}
      </svg>
    );
  };

  // ---- UI RENDER ----
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-blue-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block p-4 bg-sky-500/20 rounded-full mb-4">
            <Smartphone className="w-12 h-12 text-sky-200" />
          </motion.div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-blue-300 mb-2">Centro de Control Digital</h1>
          <p className="text-blue-200 max-w-2xl mx-auto">Optimiza tu tiempo de pantalla, mejora tu sueño y recibe un informe profesional generado con IA.</p>
        </div>

        {/* INFO CARDS */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <motion.div whileHover={{ y:-6 }} className="p-6 rounded-2xl bg-gradient-to-br from-sky-900/40 to-sky-800/30 backdrop-blur border border-sky-500/20">
            <Eye className="w-8 h-8 mb-3 text-blue-200" />
            <h3 className="font-semibold text-blue-200 mb-2">Luz Azul</h3>
            <p className="text-sm text-blue-100/80">Suprime la melatonina y puede retrasar el inicio del sueño.</p>
          </motion.div>

          <motion.div whileHover={{ y:-6 }} className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-indigo-800/30 backdrop-blur border border-indigo-500/20">
            <Brain className="w-8 h-8 mb-3 text-indigo-200" />
            <h3 className="font-semibold text-indigo-200 mb-2">Función Cognitiva</h3>
            <p className="text-sm text-indigo-100/80">Uso excesivo de pantallas reduce la atención y memoria de trabajo.</p>
          </motion.div>

          <motion.div whileHover={{ y:-6 }} className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-800/30 backdrop-blur border border-pink-500/20">
            <Zap className="w-8 h-8 mb-3 text-pink-200" />
            <h3 className="font-semibold text-pink-200 mb-2">Ritmo Circadiano</h3>
            <p className="text-sm text-pink-100/80">La exposición nocturna altera tu reloj biológico y energía diurna.</p>
          </motion.div>
        </div>

        {/* MAIN EVALUATION CARD */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Inputs */}
            <div className="space-y-4">
              <label className="block text-sm text-blue-200">Edad
                <input aria-label="Edad" value={age} onChange={e => setAge(e.target.value)} type="number" className="mt-2 w-full rounded-xl bg-white/5 p-3 outline-none focus:ring-2 focus:ring-sky-500" />
              </label>

              <label className="block text-sm text-blue-200">Horas de pantalla diarias
                <input aria-label="Horas de pantalla" step="0.5" value={screenTime} onChange={e => setScreenTime(e.target.value)} type="number" className="mt-2 w-full rounded-xl bg-white/5 p-3 outline-none focus:ring-2 focus:ring-sky-500" />
              </label>

              <label className="block text-sm text-blue-200">Horas de sueño
                <input aria-label="Horas de sueño" step="0.5" value={sleepHours} onChange={e => setSleepHours(e.target.value)} type="number" className="mt-2 w-full rounded-xl bg-white/5 p-3 outline-none focus:ring-2 focus:ring-sky-500" />
              </label>

              <label className="block text-sm text-blue-200">Dispositivo principal
                <select aria-label="Dispositivo" value={deviceType} onChange={e => setDeviceType(e.target.value)} className="mt-2 w-full rounded-xl bg-white/5 p-3 outline-none focus:ring-2 focus:ring-sky-500">
                  <option value="phone">📱 Teléfono</option>
                  <option value="computer">💻 Computador</option>
                  <option value="tablet">📲 Tablet</option>
                  <option value="multiple">🔄 Múltiples</option>
                </select>
              </label>
            </div>

            {/* Actions + Score */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <motion.button onClick={() => { evaluateScore(); }} whileHover={{ scale:1.02 }} className="flex-1 bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-3 rounded-xl">Analizar Ahora</motion.button>
                <motion.button onClick={addWeeklyEntry} whileHover={{ scale:1.02 }} className="bg-white/10 px-4 py-3 rounded-xl">Registrar</motion.button>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-blue-200">Puntuación Salud Digital</span>
                  <span className="text-xl font-bold">{score}/100</span>
                </div>
                <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: scoreWidth }} transition={{ duration: 1 }} className={`h-full ${scoreColor}`} />
                </div>
                <div className={`mt-4 p-4 rounded-2xl ${score >= 70 ? 'bg-green-500/10 border border-green-500/20' : score >= 40 ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                  <div className="flex items-start gap-3">
                    {score >= 70 ? <CheckCircle className="w-6 h-6 text-green-400" /> : <AlertCircle className="w-6 h-6 text-yellow-400" />}
                    <p className="text-sm">{feedback || "Presiona 'Analizar Ahora' para obtener feedback."}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button onClick={() => { setShowChat(prev=>!prev); }} className="bg-blue-600 px-3 py-2 rounded-xl">Chat IA</button>
                  <button onClick={generateAIReport} disabled={!validInputs() || isGeneratingReport} className="bg-emerald-600 px-3 py-2 rounded-xl">
                    {isGeneratingReport ? "Generando..." : "Generar Informe IA"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WEEKLY VISUAL + CONTROLS */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Seguimiento Semanal</h3>
            <div className="flex gap-2">
              <button onClick={clearWeekly} className="bg-white/10 px-3 py-2 rounded-md">Limpiar</button>
              <button onClick={() => { alert("Puedes exportar el PDF del informe con métricas semanales incluido."); }} className="bg-white/10 px-3 py-2 rounded-md">Ayuda</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl">
              {weeklyData.length === 0 ? (
                <div className="text-sm text-blue-200">No hay registros. Usa "Registrar" para guardar tus horas diarias.</div>
              ) : (
                <>
                  <WeeklyMiniChart data={weeklyData} />
                  <div className="mt-3 text-sm text-slate-200">Últimos {weeklyData.length} días</div>
                </>
              )}
            </div>

            <div className="p-4 bg-white/5 rounded-xl">
              <h4 className="font-semibold mb-2">Comparación vs Objetivo</h4>
              <p className="text-sm mb-3">Objetivo recomendado: dependerá de la edad. Ej: adultos: 2-3h ocio pantalla fuera trabajo.</p>
              <div className="space-y-2">
                <div className="text-xs text-blue-200">Promedio horas (semana)</div>
                <div className="text-2xl font-bold">
                  {weeklyData.length === 0 ? "—" : ( (weeklyData.reduce((s,d)=>s+d.hours,0)/weeklyData.length).toFixed(1) + " h" )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat panel (expandable) */}
        <AnimatePresence>
          {showChat && (
            <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-4 mb-8">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold">Asistente IA - Higiene del sueño</h4>
                <div className="flex gap-2">
                  <button onClick={() => setChatMessages([])} className="px-3 py-1 rounded bg-white/10">Limpiar</button>
                  <button onClick={() => setShowChat(false)} className="px-3 py-1 rounded bg-white/10">Cerrar</button>
                </div>
              </div>

              <div ref={chatListRef} className="max-h-72 overflow-y-auto p-3 space-y-3 bg-black/20 rounded mb-3">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-sm text-blue-200">Empieza la conversación — pregunta algo como "¿Cómo reduzco la luz azul por la noche?"</div>
                ) : chatMessages.map((m) => (
                  <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[75%] p-3 rounded-xl ${m.role === "user" ? "bg-blue-600 text-white" : "bg-white/5 text-white"}`}>
                      <div className="text-xs opacity-70 mb-1">{m.role === "user" ? "Tú" : "Asistente"}</div>
                      <div className="whitespace-pre-wrap">{m.content}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <textarea aria-label="Escribe tu pregunta" value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={handleChatKeyDown} placeholder="Escribe tu pregunta y presiona Enter" className="flex-1 p-3 rounded-xl bg-white/5 outline-none"></textarea>
                <button onClick={sendChatMessage} disabled={!chatInput.trim() || isChatLoading} className="px-4 py-3 rounded-xl bg-blue-600">
                  {isChatLoading ? "..." : <Send className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Informe completo (visual, listo para PDF) */}
        {aiReport && (
          <div className="mb-12">
            <div ref={reportRef} className="bg-white text-black p-8 rounded-2xl">
              {/* Portada */}
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold mb-1">📊 Informe Personalizado de Higiene Digital</h2>
                <div className="text-sm text-slate-600">{new Date().toLocaleDateString('es-CO', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</div>
              </div>

              {/* Summary */}
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div>
                  <h3 className="font-semibold mb-2">Tus métricas</h3>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li><strong>Edad:</strong> {age} años</li>
                    <li><strong>Horas pantalla:</strong> {screenTime} h/día</li>
                    <li><strong>Horas sueño:</strong> {sleepHours || "No informado"} h</li>
                    <li><strong>Dispositivo:</strong> {deviceType}</li>
                    <li><strong>Puntuación:</strong> {score}/100</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Visual</h3>
                  <div className="mb-2">
                    <div className="w-full h-6 bg-gray-200 rounded-full overflow-hidden">
                      <div style={{ width: `${score}%` }} className="h-full" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Tendencia semanal</h4>
                    <div className="mt-2">
                      <WeeklyMiniChart data={weeklyData} />
                    </div>
                  </div>
                </div>
              </div>

              <hr className="my-4" />

              {/* Contenido IA (análisis + recomendaciones + plan 30d) */}
              <div className="whitespace-pre-wrap text-slate-800" style={{ lineHeight: 1.6 }}>
                {aiReport}
              </div>

              <hr className="my-6" />

              <div className="text-sm text-slate-600">
                <p>Este informe es informativo y no reemplaza una consulta médica. Para recomendaciones personalizadas consulta a un profesional de la salud.</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={exportPDF} className="bg-emerald-600 px-4 py-3 rounded-xl flex items-center gap-2">
                <Download className="w-4 h-4" /> Exportar PDF
              </button>
              <button onClick={() => {
                const a = document.createElement('a');
                const blob = new Blob([aiReport], { type: 'text/plain' });
                a.href = URL.createObjectURL(blob);
                a.download = `informe-raw-${new Date().toISOString().split('T')[0]}.txt`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }} className="bg-white/10 px-4 py-3 rounded-xl">Descargar texto</button>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <footer className="text-center text-sm text-blue-200 py-6">
          <div>Diseño Premium • Animaciones con Framer Motion • Iconos lucide-react</div>
          <div className="text-xs text-blue-300 mt-2">✅ Integración con Gemini API completada - Endpoint: /api/chatbot/ask</div>
        </footer>
      </div>
    </main>
  );
}