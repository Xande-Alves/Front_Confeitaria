import { useState } from "react";

export default function ConsultarPedidos() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "cliente" | "status" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca(novoTipo === "status" ? "PENDENTE" : "");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    let url = "http://localhost:8080/api/pedidos";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "cliente") {
      url += `?idCliente=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "status") {
      url += `?status=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setPedidos(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum pedido encontrado.");
        }
      } else {
        setPedidos([]);
        setMensagem("Erro ao consultar pedidos.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>CONSULTAR PEDIDOS</h1>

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
              value="cliente"
              checked={tipoConsulta === "cliente"}
              onChange={() => handleTrocarTipo("cliente")}
            />
            Por Cliente (ID)
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="status"
              checked={tipoConsulta === "status"}
              onChange={() => handleTrocarTipo("status")}
            />
            Por Status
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

        {(tipoConsulta === "id" || tipoConsulta === "cliente") && (
          <div style={{ marginTop: "12px" }}>
            <label htmlFor="campoBusca">
              {tipoConsulta === "id" ? "ID do Pedido: " : "ID do Cliente: "}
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

        {tipoConsulta === "status" && (
          <div style={{ marginTop: "12px" }}>
            <label htmlFor="statusBusca">Status: </label>
            <select
              id="statusBusca"
              value={valorBusca}
              onChange={(e) => setValorBusca(e.target.value)}
            >
              <option value="PENDENTE">Pendente</option>
              <option value="CONFIRMADO">Confirmado</option>
              <option value="CONCLUIDO">Concluído</option>
            </select>
          </div>
        )}

        <button type="submit" style={{ marginTop: "12px" }}>
          Consultar
        </button>
      </form>

      {pedidos.length > 0 && (
        <table
          border="1"
          style={{
            marginTop: "16px",
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Func.</th>
              <th>Data Pedido</th>
              <th>Agendamento</th>
              <th>Total</th>
              <th>Pago</th>
              <th>Status</th>
              <th>Atendimento</th>
              <th>Endereço</th>
              <th>Detalhes</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((ped, index) => (
              <tr key={ped.idPedido ?? index}>
                <td>{ped.idPedido}</td>
                <td>{ped.idCliente}</td>
                <td>{ped.idFuncionario}</td>
                <td>{ped.dataPedido}</td>
                <td>
                  {ped.dataAgendada} {ped.horaAgendada}
                </td>
                <td>R$ {ped.valorTotal}</td>
                <td>R$ {ped.valorPago}</td>
                <td>{ped.status}</td>
                <td>{ped.tipoAtendimento}</td>
                <td>{ped.endereco || "-"}</td>
                <td>{ped.detalhesEspecificos || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
