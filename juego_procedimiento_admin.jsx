import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

export default function ProcedimientoAdministrativoGame() {
  const [fase, setFase] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [plazo, setPlazo] = useState(15);
  const [rol, setRol] = useState("");
  const [expediente, setExpediente] = useState([]);
  const [articulosUsados, setArticulosUsados] = useState([]);

  const fasesTitulo = ["Inicio", "Instrucción", "Resolución", "Recursos", "Ejecución"];

  const registrarActuacion = (texto, articulos) => {
    setExpediente([...expediente, { fecha: new Date().toLocaleString(), texto }]);
    if (articulos) {
      setArticulosUsados([...new Set([...articulosUsados, ...articulos])]);
    }
  };

  const avanzar = (correcto, texto, articulos) => {
    if (correcto) setPuntos(puntos + 10);
    else setPuntos(puntos - 5);
    setMensaje(texto);
    registrarActuacion(texto, articulos);
    setTimeout(() => setFase(fase + 1), 1500);
  };

  useEffect(() => {
    if (plazo > 0 && fase > 0 && fase < 6) {
      const timer = setTimeout(() => setPlazo(plazo - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [plazo, fase]);

  const fasesCiudadano = [
    { titulo: "Inicio del Procedimiento (Art. 14 LPAC)", texto: "Eres el interesado. Deseas solicitar una licencia de obras. ¿Cómo presentas la solicitud?", opciones: [ { txt: "Electrónicamente", correcto: true, res: "Correcto. Persona jurídica debe hacerlo por medios electrónicos.", arts: [14, 16] }, { txt: "En oficina de registro", correcto: false, res: "Solo válido si eres persona física (art. 14.1).", arts: [14] }, { txt: "Por correo ordinario", correcto: false, res: "Incorrecto. No cumple con el art. 16 LPAC.", arts: [16] } ] },
    { titulo: "Subsanación (Art. 68 LPAC)", texto: "La Administración detecta un error en tu solicitud. ¿Qué haces?", opciones: [ { txt: "Subsanar en 10 días hábiles", correcto: true, res: "Correcto. Cumples el art. 68 LPAC.", arts: [68] }, { txt: "Esperar a que caduque", correcto: false, res: "Error. La Administración puede declarar la caducidad (art. 95).", arts: [95] } ] },
    { titulo: "Alegaciones (Arts. 76–77 LPAC)", texto: "Se abre el trámite de audiencia. ¿Qué haces?", opciones: [ { txt: "Presentar alegaciones y documentos", correcto: true, res: "Correcto. Ejercitas tu derecho del art. 53 y 76.", arts: [53, 76] }, { txt: "No responder", correcto: false, res: "Pierdes oportunidad de defensa (art. 82).", arts: [82] } ] },
    { titulo: "Resolución (Art. 88 LPAC)", texto: "La Administración debe resolver en 3 meses. ¿Qué pasa si no lo hace?", opciones: [ { txt: "Silencio positivo (art. 24)", correcto: true, res: "Correcto. El procedimiento a instancia de parte genera efectos favorables.", arts: [24] }, { txt: "Silencio negativo", correcto: false, res: "Solo en casos excepcionales (art. 24.1).", arts: [24] } ] },
    { titulo: "Recursos (Arts. 121–124 LPAC)", texto: "No estás conforme con la resolución. ¿Qué recurso interpones?", opciones: [ { txt: "Recurso de alzada (1 mes)", correcto: true, res: "Correcto. Es el recurso procedente frente a actos no firmes (art. 121–122).", arts: [121, 122] }, { txt: "Recurso contencioso-administrativo directo", correcto: false, res: "Primero debes agotar la vía administrativa (art. 112).", arts: [112] } ] }
  ];

  const fasesAdministracion = [
    { titulo: "Inicio de oficio (Art. 58 LPAC)", texto: "Eres la Administración. ¿Cómo inicias el procedimiento?", opciones: [ { txt: "De oficio mediante acuerdo motivado", correcto: true, res: "Correcto. Art. 58 y 59 LPAC.", arts: [58, 59] }, { txt: "Por iniciativa de un particular", correcto: false, res: "Eso sería a instancia de parte (art. 66).", arts: [66] } ] },
    { titulo: "Medidas provisionales (Art. 56 LPAC)", texto: "Antes de resolver, ¿puedes adoptar medidas provisionales?", opciones: [ { txt: "Sí, motivadamente y si hay urgencia", correcto: true, res: "Correcto. Art. 56 LPAC.", arts: [56] }, { txt: "No, nunca", correcto: false, res: "Incorrecto. Puedes hacerlo para proteger el interés público.", arts: [56] } ] },
    { titulo: "Pruebas (Art. 77 LPAC)", texto: "El interesado presenta pruebas. ¿Qué haces?", opciones: [ { txt: "Admitir salvo que sean improcedentes, motivando", correcto: true, res: "Correcto. Motivación obligatoria (art. 77).", arts: [77, 35] }, { txt: "Rechazarlas sin motivar", correcto: false, res: "Incorrecto. Debes motivar toda decisión (art. 35).", arts: [35] } ] },
    { titulo: "Resolución (Art. 88 LPAC)", texto: "El expediente está completo. ¿Qué debe contener la resolución?", opciones: [ { txt: "Motivación, hechos y fundamentos jurídicos", correcto: true, res: "Correcto. Art. 88 LPAC.", arts: [88] }, { txt: "Solo la decisión final", correcto: false, res: "Incorrecto. Falta motivación (art. 35).", arts: [35] } ] },
    { titulo: "Ejecución forzosa (Arts. 98–104 LPAC)", texto: "El acto es firme y no se cumple voluntariamente. ¿Qué medio aplicas?", opciones: [ { txt: "Multa coercitiva", correcto: true, res: "Correcto. Art. 100 y ss. LPAC.", arts: [100, 102] }, { txt: "Prisión administrativa", correcto: false, res: "Incorrecto. No prevista en la LPAC.", arts: [100] } ] }
  ];

  const fases = rol === "Ciudadano" ? fasesCiudadano : fasesAdministracion;

  const reiniciar = () => {
    setRol("");
    setFase(0);
    setPuntos(0);
    setPlazo(15);
    setMensaje("");
    setExpediente([]);
    setArticulosUsados([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-4xl shadow-2xl rounded-2xl grid grid-cols-3 gap-4">
        <CardContent className="col-span-2 p-6 space-y-4">
          {!rol ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-4 text-center">Elige tu Rol</h2>
              <div className="flex flex-col gap-3">
                <Button onClick={() => setRol("Ciudadano")} className="text-lg">👨‍⚖️ Interesado / Ciudadano</Button>
                <Button onClick={() => setRol("Administración")} className="text-lg">🏛️ Administración Pública</Button>
              </div>
            </motion.div>
          ) : fase < fases.length ? (
            <motion.div key={fase} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <h2 className="text-xl font-bold mb-2">{fases[fase].titulo}</h2>
              <div className="flex justify-between items-center mb-4">
                {fasesTitulo.map((t, i) => (
                  <div key={i} className={`flex-1 text-center text-xs ${i <= fase ? 'text-blue-600 font-bold' : 'text-gray-400'}`}>
                    <div className={`h-2 rounded-full ${i <= fase ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                    {t}
                  </div>
                ))}
              </div>
              <p className="text-gray-700 mb-4">{fases[fase].texto}</p>
              <div className="space-y-2">
                {fases[fase].opciones.map((op, i) => (
                  <Button key={i} onClick={() => avanzar(op.correcto, op.res, op.arts)} className="w-full text-left justify-start">
                    {op.txt}
                  </Button>
                ))}
              </div>
              <p className="text-blue-600 mt-3">{mensaje}</p>
              <div className="mt-4">
                <Progress value={(fase / fases.length) * 100} />
                <p className="text-sm text-gray-500 mt-1">⏳ Plazo restante: {plazo} segundos</p>
                <p className="text-sm text-gray-500">Puntuación: {puntos}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h2 className="text-2xl font-bold mb-4">Fin del Procedimiento</h2>
              <p className="text-gray-700 mb-2">Has completado el rol de {rol} conforme a la Ley 39/2015.</p>
              <p className="text-lg font-semibold">Puntuación final: {puntos} puntos</p>
              <div className="bg-gray-100 rounded-lg p-4 mt-4 text-left">
                <h3 className="font-bold mb-2">📘 Artículos aplicados:</h3>
                <p className="text-sm text-gray-700">{articulosUsados.length > 0 ? articulosUsados.sort((a,b) => a - b).map(a => `Art. ${a}`).join(', ') : 'No se registraron artículos.'}</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 mt-4 text-left">
                <h3 className="font-bold mb-2">🧩 Evaluación:</h3>
                <p className="text-sm text-gray-700">{puntos >= 50 ? 'Excelente conocimiento del procedimiento administrativo.' : puntos >= 20 ? 'Buen desempeño, pero revisa los artículos señalados.' : 'Repasa los fundamentos legales y los plazos de la LPAC.'}</p>
              </div>
              <Button onClick={reiniciar} className="mt-4">Reiniciar juego</Button>
            </motion.div>
          )}
        </CardContent>

        <CardContent className="col-span-1 bg-gray-50 border-l overflow-y-auto p-4 rounded-r-2xl">
          <h3 className="text-lg font-bold mb-2">📂 Expediente Administrativo</h3>
          {expediente.length === 0 ? (
            <p className="text-gray-500 text-sm">Aún no hay actuaciones registradas.</p>
          ) : (
            <ul className="text-sm space-y-1">
              {expediente.map((act, i) => (
                <li key={i} className="border-b pb-1"><strong>{act.fecha}:</strong> {act.texto}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
