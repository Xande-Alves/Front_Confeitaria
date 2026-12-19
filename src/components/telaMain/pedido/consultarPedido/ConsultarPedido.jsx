import { useState } from "react";

export default function ConsultarPedidos() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "cliente" | "status" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca(novoTipo === "status" ? "PENDENTE" : "");
    setPedidoSelecionado(null);
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setPedidoSelecionado(null);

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
        const listaValida = Array.isArray(lista) ? lista.filter(Boolean) : [];
        setPedidos(listaValida);

        if (listaValida.length === 0) {
          setMensagem("Nenhum pedido encontrado.");
        } else if (tipoConsulta === "id") {
          // Se buscou por ID, já seleciona automaticamente para exibir itens e pagamentos
          setPedidoSelecionado(listaValida[0]);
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

  const handleSelecionarPedido = (ped) => {
    setPedidoSelecionado(ped);
  };

  const itens = pedidoSelecionado?.itensPedido ?? [];
  const pagamentos = pedidoSelecionado?.pagamentos ?? [];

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
              <tr
                key={ped.idPedido ?? index}
                onClick={() => handleSelecionarPedido(ped)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    pedidoSelecionado?.idPedido === ped.idPedido
                      ? "#e0f2fe"
                      : "transparent",
                }}
              >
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

      {/* === DETALHES DO PEDIDO SELECIONADO (ITENS E PAGAMENTOS) === */}
      {pedidoSelecionado && (
        <div style={{ marginTop: "24px" }}>
          <h2>Detalhes do Pedido #{pedidoSelecionado.idPedido}</h2>

          <h3>Itens do Pedido</h3>
          {itens.length > 0 ? (
            <table
              border="1"
              style={{
                marginTop: "8px",
                borderCollapse: "collapse",
                width: "100%",
              }}
            >
              <thead>
                <tr>
                  <th>ID Item</th>
                  <th>ID Produto</th>
                  <th>Quantidade</th>
                  <th>Valor Parcial</th>
                  <th>Observações</th>
                </tr>
              </thead>
              <tbody>
                {itens.map((item, idx) => (
                  <tr key={item.idItem ?? idx}>
                    <td>{item.idItem}</td>
                    <td>{item.idProduto}</td>
                    <td>{item.quantidade}</td>
                    <td>R$ {item.valorParcial}</td>
                    <td>{item.observacoes || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Nenhum item registrado neste pedido.</p>
          )}

          <h3 style={{ marginTop: "16px" }}>Pagamentos</h3>
          {pagamentos.length > 0 ? (
            <table
              border="1"
              style={{
                marginTop: "8px",
                borderCollapse: "collapse",
                width: "100%",
              }}
            >
              <thead>
                <tr>
                  <th>ID Pagamento</th>
                  <th>Valor Pago</th>
                  <th>Data Pagamento</th>
                  <th>Comprovante</th>
                </tr>
              </thead>
              <tbody>
                {pagamentos.map((pag, idx) => (
                  <tr key={pag.idPagamento ?? idx}>
                    <td>{pag.idPagamento}</td>
                    <td>R$ {pag.valorPago}</td>
                    <td>{pag.dataPagamento}</td>
                    <td>{pag.comprovante || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Nenhum pagamento registrado neste pedido.</p>
          )}
        </div>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
