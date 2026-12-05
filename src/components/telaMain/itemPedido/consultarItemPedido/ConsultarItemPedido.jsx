import { useState } from "react";

export default function ConsultarItensPedido() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "idPedido" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [itens, setItens] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca("");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    let url = "http://localhost:8080/api/itens-pedido";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "idPedido") {
      url += `?idPedido=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setItens(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum item encontrado.");
        }
      } else {
        setItens([]);
        setMensagem("Erro ao consultar itens de pedido.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>CONSULTAR ITENS DE PEDIDO</h1>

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
            Por ID do Item
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="idPedido"
              checked={tipoConsulta === "idPedido"}
              onChange={() => handleTrocarTipo("idPedido")}
            />
            Por ID do Pedido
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
              {tipoConsulta === "id" ? "ID do Item: " : "ID do Pedido: "}
            </label>
            <input
              id="campoBusca"
              type="number"
              min="1"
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

      {itens.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID Item</th>
              <th>ID Pedido</th>
              <th>ID Produto</th>
              <th>Quantidade</th>
              <th>Valor Parcial</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            {itens.map((item, index) => (
              <tr key={item.idItem ?? index}>
                <td>{item.idItem}</td>
                <td>{item.idPedido}</td>
                <td>{item.idProduto}</td>
                <td>{item.quantidade}</td>
                <td>R$ {item.valorParcial}</td>
                <td>{item.observacoes || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}