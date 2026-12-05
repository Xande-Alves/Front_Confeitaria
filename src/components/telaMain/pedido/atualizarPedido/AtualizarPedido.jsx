import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function AtualizarPedido() {
  const { funcionario } = useAuth();
  const [filtroTipo, setFiltroTipo] = useState("todos"); // "cliente" | "status" | "todos"
  const [filtroValor, setFiltroValor] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setPedidoSelecionado(null);

    let url = "http://localhost:8080/api/pedidos";
    if (filtroTipo === "cliente" && filtroValor) {
      url += `?idCliente=${encodeURIComponent(filtroValor)}`;
    } else if (filtroTipo === "status" && filtroValor) {
      url += `?status=${encodeURIComponent(filtroValor)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        const listaValida = Array.isArray(lista) ? lista.filter(Boolean) : [];
        setPedidos(listaValida);
        if (listaValida.length === 0) {
          setMensagem("Nenhum pedido encontrado.");
        }
      } else {
        setMensagem("Erro ao buscar pedidos.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const handleSelecionarLinha = (ped) => {
    setPedidoSelecionado({ ...ped });
    setMensagem("");
  };

  const atualizarCampo = (campo, valor) => {
    setPedidoSelecionado((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const handleAtualizar = async (e) => {
    e.preventDefault();

    const horaFormatada =
      pedidoSelecionado.horaAgendada &&
      pedidoSelecionado.horaAgendada.length === 5
        ? `${pedidoSelecionado.horaAgendada}:00`
        : pedidoSelecionado.horaAgendada;

    try {
      const response = await fetch("http://localhost:8080/api/pedidos", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify({
          ...pedidoSelecionado,
          idCliente: parseInt(pedidoSelecionado.idCliente, 10),
          idFuncionario: parseInt(pedidoSelecionado.idFuncionario, 10),
          horaAgendada: horaFormatada,
          valorTotal: parseFloat(pedidoSelecionado.valorTotal),
          valorPago: parseFloat(pedidoSelecionado.valorPago),
        }),
      });

      if (response.ok) {
        setMensagem("Pedido atualizado com sucesso!");
        setPedidos((prev) =>
          prev.map((p) =>
            p.idPedido === pedidoSelecionado.idPedido ? pedidoSelecionado : p,
          ),
        );
        setPedidoSelecionado(null);
      } else {
        setMensagem("Não foi possível atualizar o pedido.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR PEDIDO</h1>

      <form onSubmit={handleBuscar}>
        <label htmlFor="filtroTipo">Filtrar por: </label>
        <select
          id="filtroTipo"
          value={filtroTipo}
          onChange={(e) => {
            setFiltroTipo(e.target.value);
            setFiltroValor(e.target.value === "status" ? "PENDENTE" : "");
          }}
        >
          <option value="todos">Todos</option>
          <option value="cliente">ID do Cliente</option>
          <option value="status">Status</option>
        </select>

        {filtroTipo === "cliente" && (
          <input
            type="number"
            min="1"
            value={filtroValor}
            onChange={(e) => setFiltroValor(e.target.value)}
            placeholder="ID do Cliente"
            style={{ marginLeft: "8px" }}
            required
          />
        )}

        {filtroTipo === "status" && (
          <select
            value={filtroValor}
            onChange={(e) => setFiltroValor(e.target.value)}
            style={{ marginLeft: "8px" }}
          >
            <option value="PENDENTE">Pendente</option>
            <option value="CONFIRMADO">Confirmado</option>
            <option value="CONCLUIDO">Concluído</option>
          </select>
        )}

        <button type="submit" style={{ marginLeft: "8px" }}>
          Buscar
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
              <th>Data Agendada</th>
              <th>Hora</th>
              <th>Total</th>
              <th>Pago</th>
              <th>Status</th>
              <th>Atendimento</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((ped, index) => (
              <tr
                key={ped?.idPedido ?? index}
                onClick={() => handleSelecionarLinha(ped)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    pedidoSelecionado?.idPedido === ped?.idPedido
                      ? "#e0f2fe"
                      : "transparent",
                }}
              >
                <td>{ped?.idPedido}</td>
                <td>{ped?.idCliente}</td>
                <td>{ped?.dataAgendada}</td>
                <td>{ped?.horaAgendada}</td>
                <td>R$ {ped?.valorTotal}</td>
                <td>R$ {ped?.valorPago}</td>
                <td>{ped?.status}</td>
                <td>{ped?.tipoAtendimento}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pedidoSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>Editando Pedido #{pedidoSelecionado.idPedido}</h2>

          <label htmlFor="editIdCliente">ID Cliente: </label>
          <input
            id="editIdCliente"
            type="number"
            min="1"
            value={pedidoSelecionado.idCliente}
            onChange={(e) => atualizarCampo("idCliente", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editIdFuncionario">ID Funcionário: </label>
          <input
            id="editIdFuncionario"
            type="number"
            min="1"
            value={pedidoSelecionado.idFuncionario}
            onChange={(e) => atualizarCampo("idFuncionario", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editDataAgendada">Data Agendada: </label>
          <input
            id="editDataAgendada"
            type="date"
            value={pedidoSelecionado.dataAgendada}
            onChange={(e) => atualizarCampo("dataAgendada", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editHoraAgendada">Hora Agendada: </label>
          <input
            id="editHoraAgendada"
            type="time"
            value={pedidoSelecionado.horaAgendada}
            onChange={(e) => atualizarCampo("horaAgendada", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editValorTotal">Valor Total (R$): </label>
          <input
            id="editValorTotal"
            type="number"
            step="0.01"
            min="0"
            value={pedidoSelecionado.valorTotal}
            onChange={(e) => atualizarCampo("valorTotal", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editValorPago">Valor Pago (R$): </label>
          <input
            id="editValorPago"
            type="number"
            step="0.01"
            min="0"
            value={pedidoSelecionado.valorPago}
            onChange={(e) => atualizarCampo("valorPago", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editStatus">Status: </label>
          <select
            id="editStatus"
            value={pedidoSelecionado.status}
            onChange={(e) => atualizarCampo("status", e.target.value)}
          >
            <option value="PENDENTE">Pendente</option>
            <option value="CONFIRMADO">Confirmado</option>
            <option value="CONCLUIDO">Concluído</option>
          </select>
          <br />

          <label htmlFor="editTipoAtendimento">Tipo de Atendimento: </label>
          <select
            id="editTipoAtendimento"
            value={pedidoSelecionado.tipoAtendimento}
            onChange={(e) => atualizarCampo("tipoAtendimento", e.target.value)}
          >
            <option value="RETIRADA">Retirada</option>
            <option value="ENTREGA">Entrega</option>
          </select>
          <br />

          <label htmlFor="editEndereco">Endereço: </label>
          <input
            id="editEndereco"
            type="text"
            value={pedidoSelecionado.endereco ?? ""}
            onChange={(e) => atualizarCampo("endereco", e.target.value)}
          />
          <br />

          <label htmlFor="editDetalhes">Detalhes Específicos: </label>
          <input
            id="editDetalhes"
            type="text"
            value={pedidoSelecionado.detalhesEspecificos ?? ""}
            onChange={(e) =>
              atualizarCampo("detalhesEspecificos", e.target.value)
            }
          />
          <br />

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => setPedidoSelecionado(null)}
            style={{ marginLeft: "8px" }}
          >
            Cancelar
          </button>
        </form>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
