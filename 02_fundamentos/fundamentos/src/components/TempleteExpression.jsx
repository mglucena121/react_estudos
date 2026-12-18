const TempleteExpression = () => {
  const nome = "Mario";
  const dados = {
    idade: 29,
    profissao: "Programador",
  };

  return (
    <div>
      <h2>Bem-vindo, {nome}!</h2>
      <p>A soma {2 + 2}</p>
      <p>Idade: {dados.idade}</p>
      <p>Profissão: {dados.profissao}</p>
    </div>
  );
};

export default TempleteExpression;
