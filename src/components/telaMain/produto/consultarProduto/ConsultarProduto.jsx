import { useState } from "react";

const NOMES_TIPO = {
  GENERICO: "Produto Genérico",
  BEM_CASADO: "Bem-Casado",
  BOLO: "Bolo",
  BOLO_BOMBOM: "Bolo Bombom",
  BOMBOM: "Bombom",
  BRIGADEIRO: "Brigadeiro",
  PIRULITO_CHOCOLATE: "Pirulito de Chocolate",
};

export default function ConsultarProdutos() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "nome" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca("");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    let url = "http://localhost:8080/api/produtos";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "nome") {
      url += `?nome=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setProdutos(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum produto encontrado.");
        }
      } else {
        setProdutos([]);
        setMensagem("Erro ao consultar produtos.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const renderDetalhesEspecificos = (prod) => {
    switch (prod.tipoProduto) {
      case "BEM_CASADO":
        return `Unidade: R$ ${prod.precoUnidade}`;
      case "BOLO":
        return `${prod.diametro}cm | ${prod.peso}kg | Massa: ${prod.tipoMassa} | Cobertura: ${prod.tipoCobertura} | Recheio: ${prod.tipoRecheio} | ${prod.andares} andar(es) | Preço/Diâm: R$ ${prod.precoDiametro}`;
      case "BOLO_BOMBOM":
        return `Massa: ${prod.tipoMassa} | Recheio: ${prod.tipoRecheio} | Unidade: R$ ${prod.precoUnidade}`;
      case "BOMBOM":
        return `Sabor: ${prod.saborBombom} | Recheio: ${prod.tipoRecheio} | Unidade: R$ ${prod.precoUnidade}`;
      case "BRIGADEIRO":
        return `Sabor: ${prod.saborBrigadeiro} | ${prod.personalizado ? `Personalizado (${prod.tema})` : "Padrão"} | Unidade: R$ ${prod.precoUnidade}`;
      case "PIRULITO_CHOCOLATE":
        return `Sabor: ${prod.saborPirulito} | Unidade: R$ ${prod.precoUnidade}`;
      default:
        return "-";
    }
  };

  return (
    <div>
      <h1>CONSULTAR PRODUTOS</h1>

      <form onSubmit={handleConsultar}>
        <div>
          <label>
            <input
              type="radio"
              name="tipoConsulta"
              value="id"
              checked={tipoConsulta === "id"}
              onChange={() => handleTrocarTipo("id")}
            />
            Por ID
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="nome"
              checked={tipoConsulta === "nome"}
              onChange={() => handleTrocarTipo("nome")}
            />
            Por nome
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="todos"
              checked={tipoConsulta === "todos"}
              onChange={() => handleTrocarTipo("todos")}
            />
            Listar todos
          </label>
        </div>

        {tipoConsulta !== "todos" && (
          <div style={{ marginTop: "12px" }}>
            <label htmlFor="campoBusca">
              {tipoConsulta === "id" ? "ID do Produto: " : "Nome do Produto: "}
            </label>
            <input
              id="campoBusca"
              type={tipoConsulta === "id" ? "number" : "text"}
              min={tipoConsulta === "id" ? "1" : undefined}
              value={valorBusca}
              onChange={(e) => setValorBusca(e.target.value)}
              required
            />
          </div>
        )}

        <button type="submit" style={{ marginTop: "12px" }}>
          Consultar
        </button>
      </form>

      {produtos.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Nome</th>
              <th>Descrição</th>
              <th>Preço Final</th>
              <th>Detalhes Específicos</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((prod, index) => (
              <tr key={prod.idProduto ?? index}>
                <td>{prod.idProduto}</td>
                <td>{NOMES_TIPO[prod.tipoProduto] ?? prod.tipoProduto}</td>
                <td>{prod.nome}</td>
                <td>{prod.descricao}</td>
                <td>R$ {prod.precoFinal}</td>
                <td>{renderDetalhesEspecificos(prod)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}