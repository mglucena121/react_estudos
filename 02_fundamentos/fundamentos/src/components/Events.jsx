const events = () => {
  const eventoClick = () => {
    console.log("Evento de click ativado!");
  };

  // Função de renderização de eventos:
  const eventoRender = (evento) => {
    if (evento) {
      return <h1>Rederização ativa</h1>;
    } else {
      return <h1>Renderização inativa</h1>;
    }
  };

  return (
    <div>
      <div>
        <button onClick={() => alert("Botão clicado!")}>Clique aqui</button>
      </div>

      {/* Evento de click com função */}
      <div>
        <button onClick={eventoClick}>Clique com função</button>
      </div>

      {/* Evento de renderização */}
      <div>{eventoRender(true)}</div>
      <div>{eventoRender(false)}</div>
    </div>
  );
};

export default events;
