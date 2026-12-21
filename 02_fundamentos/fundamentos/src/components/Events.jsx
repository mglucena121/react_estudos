const events = () => {
  const eventoClick = () => {
    console.log("Evento de click ativado!");
  };

  return (
    <div>
      <div>
        <button onClick={() => alert("Botão clicado!")}>Clique aqui</button>
      </div>

      <div>
        <button onClick={eventoClick}>Clique com função</button>
      </div>
    </div>
  );
};

export default events;
