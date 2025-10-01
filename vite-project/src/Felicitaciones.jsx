import "./index.css";
function Felicitaciones({ puntaje, reiniciarQuiz }) {
  return (
    <div className ="felicitacion">
      <h2>¡Felicidades! 🎉</h2>
      <p>Tu puntaje final es: {puntaje}</p>
      <button onClick={reiniciarQuiz}>Reiniciar Quiz</button>
    </div>
  );
}

export default Felicitaciones;
