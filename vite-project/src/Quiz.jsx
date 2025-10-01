import React, { useState } from "react";
import "./index.css";

function Quiz({ preguntas, onTerminar }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]); // guarda { respuesta, correcta }

  const handleAnswer = (questionIndex, answer) => {
    const nuevaRespuestas = [...userAnswers];
    const correcta = preguntas[questionIndex].correcta;
    nuevaRespuestas[questionIndex] = { respuesta: answer, correcta };
    setUserAnswers(nuevaRespuestas);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < preguntas.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinishQuiz = () => {
    const puntaje = userAnswers.filter(a => a.respuesta === a.correcta).length;
    onTerminar(puntaje);
  };

  const preguntaActual = preguntas[currentQuestion];
  const respuestaSeleccionada = userAnswers[currentQuestion]?.respuesta;

  return (
    <div className="quiz-container">
      <div style={{ display: "flex", justifyContent: "center", gap: "5px", marginBottom: "20px" }}>
        {preguntas.map((_, index) => {
          const userAnswer = userAnswers[index];
          let clase = "";

          if (currentQuestion == index) {
            clase = "activo";
          
          } else if(userAnswer) {
            clase = "activo";
          }

          return (
            <div key={index} className={`indicador ${clase}`}>
              {index + 1}
            </div>
          );
        })}
      </div>

      {/* Pregunta y bandera */}
      <p>{preguntaActual.texto}</p>
      <img
        src={preguntaActual.bandera}
        alt="Bandera del país"
        style={{ width: "150px", margin: "20px 0" }}
      />

      {/* Opciones */}
      <div>
        {preguntaActual.opciones.map((opcion, index) => {
          let color = "";
          if (respuestaSeleccionada) {
            if (opcion === preguntaActual.correcta) color = "green";
            else if (opcion === respuestaSeleccionada && opcion !== preguntaActual.correcta) color = "red";
          }

          return (
            <button
              key={index}
              onClick={() => !respuestaSeleccionada && handleAnswer(currentQuestion, opcion)}
              style={{ 
                margin: "5px", 
                backgroundColor: color || "#343964",
                color: "white",
                cursor: respuestaSeleccionada ? "default" : "pointer"
              }}
              disabled={!!respuestaSeleccionada}
            >
              {opcion}
            </button>
          );
        })}
      </div>

      {/* Navegación */}
      <div style={{ marginTop: "20px" }}>
        {currentQuestion > 0 && (
          
          <button onClick={handlePrevQuestion} style={{ marginRight: "10px" }}>
            Anterior
          </button>
        )}
        {currentQuestion < preguntas.length - 1 && (
          <button onClick={handleNextQuestion}>Siguiente</button>
        )}
        {currentQuestion === preguntas.length - 1 && (
          <button onClick={handleFinishQuiz} style={{ marginLeft: "10px" }}>
            Terminar Quiz
          </button>
        )}
      </div>
    </div>
  );
}
export default Quiz;