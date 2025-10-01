function Pregunta({ pregunta, onResponder }) {
  return (
    <div>
      <h2>{pregunta.texto}</h2>
      <img src={pregunta.bandera} alt="Bandera" width="150" />
      <div>
        {pregunta.opciones.map((op, i) => (
          <button 
            key={i} 
            //style={{ margin: "1px" }} 
            onClick={() => onResponder(op)}
          >
            {op}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Pregunta;
