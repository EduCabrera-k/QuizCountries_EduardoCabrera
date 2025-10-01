import { useState, useEffect } from "react";
import Quiz from "./Quiz";
import Felicitaciones from "./Felicitaciones";
import "./index.css";

function App() {
  const [quizTerminado, setQuizTerminado] = useState(false);
  const [preguntas, setPreguntas] = useState([]);
  const [puntaje, setPuntaje] = useState(0);

  // Función para generar opciones aleatorias
  const generarOpciones = (correcta, data) => {
    let opciones = [correcta];
    while (opciones.length < 4) {
      const random = data[Math.floor(Math.random() * data.length)].name.common;
      if (!opciones.includes(random)) opciones.push(random);
    }
    return opciones.sort(() => 0.5 - Math.random());
  };

  // Función para cargar el quiz automáticamente
  const cargarQuiz = async () => {
    try {
      const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
      const data = await res.json();

      // Tomamos 10 países al azar
      const paises = data.sort(() => 0.5 - Math.random()).slice(0, 10);

      // Creamos preguntas
      const preguntasAPI = paises.map((pais) => ({
        texto: `¿Cuál es este país?`,
        bandera: pais.flags.png,
        correcta: pais.name.common,
        opciones: generarOpciones(pais.name.common, data),
      }));

      setPreguntas(preguntasAPI);
      setQuizTerminado(false);
      setPuntaje(0);
    } catch (error) {
      console.error("Error al obtener países:", error);
    }
  };

  // Cargar quiz al inicio automáticamente
  useEffect(() => {
    cargarQuiz();
  }, []);

  // Función que se llama cuando termina el quiz
  const terminarQuiz = (puntajeFinal) => {
    setPuntaje(puntajeFinal);
    setQuizTerminado(true);
  };

  // Función para reiniciar
  const reiniciarQuiz = () => {
    cargarQuiz();
  };

  return (
    <div>
      {preguntas.length > 0 && !quizTerminado && (
        <div>
          <h2>Country Quiz 🌎</h2>
          <Quiz preguntas={preguntas} onTerminar={terminarQuiz} />
        </div>
      )}

      {quizTerminado && (
        <Felicitaciones puntaje={puntaje} reiniciarQuiz={reiniciarQuiz} />
      )}
    </div>
  );
}

export default App;



