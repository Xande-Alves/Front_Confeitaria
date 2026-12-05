import { useState } from "react";

export default function ConsultarPagamentos() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "idPedido" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [pagamentos, setPagamentos] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca("");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    let url = "http://localhost:8080/api/pagamentos";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "idPedido") {
      url += `?idPedido=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setPagamentos(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum pagamento encontrado.");
        }
      } else {
        setPagamentos([]);
        setMensagem("Erro ao consultar pagamentos.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>CONSULTAR PAGAMENTOS</h1>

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
            Por ID do Pagamento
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
              {tipoConsulta === "id" ? "ID do Pagamento: " : "ID do Pedido: "}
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

      {pagamentos.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID Pagamento</th>
              <th>ID Pedido</th>
              <th>Valor Pago</th>
              <th>Data Pagamento</th>
              <th>Comprovante</th>
            </tr>
          </thead>
          <tbody>
            {pagamentos.map((pag, index) => (
              <tr key={pag.idPagamento ?? index}>
                <td>{pag.idPagamento}</td>
                <td>{pag.idPedido}</td>
                <td>R$ {pag.valorPago}</td>
                <td>{pag.dataPagamento}</td>
                <td>{pag.comprovante}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}