import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function AtualizarPagamento() {
  const { funcionario } = useAuth();
  const [idPedidoBusca, setIdPedidoBusca] = useState("");
  const [pagamentos, setPagamentos] = useState([]);
  const [pagamentoSelecionado, setPagamentoSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setPagamentoSelecionado(null);

    try {
      const url = idPedidoBusca
        ? `http://localhost:8080/api/pagamentos?idPedido=${encodeURIComponent(idPedidoBusca)}`
        : "http://localhost:8080/api/pagamentos";
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setPagamentos(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum pagamento encontrado.");
        }
      } else {
        setMensagem("Erro ao buscar pagamentos.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const handleSelecionarLinha = (pag) => {
    setPagamentoSelecionado({ ...pag });
    setMensagem("");
  };

  const handleAtualizar = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/pagamentos", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify({
          idPagamento: pagamentoSelecionado.idPagamento,
          idPedido: parseInt(pagamentoSelecionado.idPedido, 10),
          valorPago: parseFloat(pagamentoSelecionado.valorPago),
          dataPagamento: pagamentoSelecionado.dataPagamento,
          comprovante: pagamentoSelecionado.comprovante,
        }),
      });

      if (response.ok) {
        setMensagem("Pagamento atualizado com sucesso!");
        setPagamentos((prev) =>
          prev.map((p) =>
            p.idPagamento === pagamentoSelecionado.idPagamento ? pagamentoSelecionado : p
          )
        );
        setPagamentoSelecionado(null);
      } else {
        setMensagem("Não foi possível atualizar o pagamento.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR PAGAMENTO</h1>

      <form onSubmit={handleBuscar}>
        <label htmlFor="buscaIdPedido">Buscar por ID do Pedido (vazio = todos): </label>
        <input
          id="buscaIdPedido"
          type="number"
          min="1"
          value={idPedidoBusca}
          onChange={(e) => setIdPedidoBusca(e.target.value)}
          placeholder="Ex: 1"
        />
        <button type="submit">Buscar</button>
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
              <tr
                key={pag.idPagamento ?? index}
                onClick={() => handleSelecionarLinha(pag)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    pagamentoSelecionado?.idPagamento === pag.idPagamento
                      ? "#e0f2fe"
                      : "transparent",
                }}
              >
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

      {pagamentoSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>Editando Pagamento #{pagamentoSelecionado.idPagamento}</h2>

          <label htmlFor="editIdPedido">ID do Pedido: </label>
          <input
            id="editIdPedido"
            type="number"
            min="1"
            value={pagamentoSelecionado.idPedido}
            onChange={(e) =>
              setPagamentoSelecionado({ ...pagamentoSelecionado, idPedido: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editValorPago">Valor Pago (R$): </label>
          <input
            id="editValorPago"
            type="number"
            step="0.01"
            min="0.01"
            value={pagamentoSelecionado.valorPago}
            onChange={(e) =>
              setPagamentoSelecionado({ ...pagamentoSelecionado, valorPago: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editDataPagamento">Data do Pagamento: </label>
          <input
            id="editDataPagamento"
            type="date"
            value={pagamentoSelecionado.dataPagamento}
            onChange={(e) =>
              setPagamentoSelecionado({
                ...pagamentoSelecionado,
                dataPagamento: e.target.value,
              })
            }
            required
          />
          <br />

          <label htmlFor="editComprovante">Comprovante: </label>
          <input
            id="editComprovante"
            type="text"
            value={pagamentoSelecionado.comprovante}
            onChange={(e) =>
              setPagamentoSelecionado({ ...pagamentoSelecionado, comprovante: e.target.value })
            }
            required
          />
          <br />

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => setPagamentoSelecionado(null)}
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