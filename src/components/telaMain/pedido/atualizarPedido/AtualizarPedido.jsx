import { useState, useEffect } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function AtualizarPedido() {
  const { funcionario } = useAuth();
  const hoje = new Date().toISOString().split("T")[0];

  const [filtroTipo, setFiltroTipo] = useState("todos"); // "cliente" | "status" | "todos"
  const [filtroValor, setFiltroValor] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);

  // Itens e Pagamentos vinculados ao pedido selecionado
  const [itens, setItens] = useState([]);
  const [pagamentos, setPagamentos] = useState([]);

  // Rascunho para adicionar novo item
  const [novoIdProduto, setNovoIdProduto] = useState("");
  const [novaQtd, setNovaQtd] = useState("1");
  const [novaObs, setNovaObs] = useState("");

  // Rascunho para adicionar novo pagamento
  const [novoValorPago, setNovoValorPago] = useState("");
  const [novaDataPagamento, setNovaDataPagamento] = useState(hoje);
  const [novoComprovante, setNovoComprovante] = useState("");

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/produtos")
      .then((res) => (res.ok ? res.json() : []))
      .then((lista) =>
        setProdutos(Array.isArray(lista) ? lista.filter(Boolean) : []),
      )
      .catch(() => {});
  }, []);

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setPedidoSelecionado(null);
    setItens([]);
    setPagamentos([]);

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

  const handleSelecionarLinha = async (ped) => {
    setPedidoSelecionado({ ...ped });
    setMensagem("");

    try {
      const [resItens, resPags] = await Promise.all([
        fetch(
          `http://localhost:8080/api/itens-pedido?idPedido=${ped.idPedido}`,
        ),
        fetch(`http://localhost:8080/api/pagamentos?idPedido=${ped.idPedido}`),
      ]);

      if (resItens.ok) {
        const listaItens = await resItens.json();
        setItens(Array.isArray(listaItens) ? listaItens.filter(Boolean) : []);
      } else {
        setItens([]);
      }

      if (resPags.ok) {
        const listaPags = await resPags.json();
        setPagamentos(
          Array.isArray(listaPags) ? listaPags.filter(Boolean) : [],
        );
      } else {
        setPagamentos([]);
      }
    } catch (error) {
      console.error("Erro ao carregar itens/pagamentos:", error);
      setItens([]);
      setPagamentos([]);
    }
  };

  const atualizarCampo = (campo, valor) => {
    setPedidoSelecionado((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  // === Manipulação de Itens ===
  const atualizarItem = (index, campo, valor) => {
    setItens((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const atualizado = { ...item, [campo]: valor };
        if (campo === "quantidade" || campo === "idProduto") {
          const prod = produtos.find(
            (p) => p.idProduto === parseInt(atualizado.idProduto, 10),
          );
          const precoBase = prod
            ? (prod.precoUnidade ?? prod.precoFinal ?? 0)
            : 0;
          const qtdNum = parseInt(atualizado.quantidade, 10) || 0;
          atualizado.valorParcial = Number((precoBase * qtdNum).toFixed(2));
        }
        return atualizado;
      }),
    );
  };

  const handleAdicionarItem = () => {
    if (!novoIdProduto || parseInt(novaQtd, 10) < 1) {
      setMensagem("Selecione um produto e informe uma quantidade válida.");
      return;
    }

    const prod = produtos.find(
      (p) => p.idProduto === parseInt(novoIdProduto, 10),
    );
    const precoBase = prod ? (prod.precoUnidade ?? prod.precoFinal ?? 0) : 0;
    const qtdNum = parseInt(novaQtd, 10);

    setItens((prev) => [
      ...prev,
      {
        idPedido: pedidoSelecionado.idPedido,
        idProduto: parseInt(novoIdProduto, 10),
        quantidade: qtdNum,
        valorParcial: Number((precoBase * qtdNum).toFixed(2)),
        observacoes: novaObs,
      },
    ]);

    setNovoIdProduto("");
    setNovaQtd("1");
    setNovaObs("");
  };

  const handleRemoverItem = (index) => {
    setItens((prev) => prev.filter((_, i) => i !== index));
  };

  // === Manipulação de Pagamentos ===
  const atualizarPagamento = (index, campo, valor) => {
    setPagamentos((prev) =>
      prev.map((pag, i) => (i === index ? { ...pag, [campo]: valor } : pag)),
    );
  };

  const handleAdicionarPagamento = () => {
    const valorNum = parseFloat(novoValorPago);
    if (isNaN(valorNum) || valorNum <= 0 || !novaDataPagamento) {
      setMensagem("Informe um valor válido e a data do pagamento.");
      return;
    }

    setPagamentos((prev) => [
      ...prev,
      {
        idPedido: pedidoSelecionado.idPedido,
        valorPago: Number(valorNum.toFixed(2)),
        dataPagamento: novaDataPagamento,
        comprovante: novoComprovante,
      },
    ]);

    setNovoValorPago("");
    setNovaDataPagamento(hoje);
    setNovoComprovante("");
  };

  const handleRemoverPagamento = (index) => {
    setPagamentos((prev) => prev.filter((_, i) => i !== index));
  };

  // Totais recalculados em tempo real
  const valorTotalCalculado = itens.reduce(
    (acc, item) => acc + (parseFloat(item.valorParcial) || 0),
    0,
  );
  const valorPagoCalculado = pagamentos.reduce(
    (acc, pag) => acc + (parseFloat(pag.valorPago) || 0),
    0,
  );

  const handleAtualizar = async (e) => {
    e.preventDefault();

    const horaFormatada =
      pedidoSelecionado.horaAgendada &&
      pedidoSelecionado.horaAgendada.length === 5
        ? `${pedidoSelecionado.horaAgendada}:00`
        : pedidoSelecionado.horaAgendada;

    const payload = {
      ...pedidoSelecionado,
      idCliente: parseInt(pedidoSelecionado.idCliente, 10),
      idFuncionario: parseInt(pedidoSelecionado.idFuncionario, 10),
      horaAgendada: horaFormatada,
      valorTotal: Number(valorTotalCalculado.toFixed(2)),
      valorPago: Number(valorPagoCalculado.toFixed(2)),
      itensPedido: itens.map((item) => ({
        ...item,
        idPedido: pedidoSelecionado.idPedido,
        idProduto: parseInt(item.idProduto, 10),
        quantidade: parseInt(item.quantidade, 10),
        valorParcial: Number(parseFloat(item.valorParcial || 0).toFixed(2)),
      })),
      pagamentos: pagamentos.map((pag) => ({
        ...pag,
        idPedido: pedidoSelecionado.idPedido,
        valorPago: Number(parseFloat(pag.valorPago || 0).toFixed(2)),
      })),
    };

    try {
      const response = await fetch("http://localhost:8080/api/pedidos", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setMensagem("Pedido, itens e pagamentos atualizados com sucesso!");
        setPedidos((prev) =>
          prev.map((p) =>
            p.idPedido === pedidoSelecionado.idPedido
              ? {
                  ...pedidoSelecionado,
                  valorTotal: payload.valorTotal,
                  valorPago: payload.valorPago,
                }
              : p,
          ),
        );
        setPedidoSelecionado(null);
        setItens([]);
        setPagamentos([]);
        await handleBuscar(e);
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

          <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
            <legend>Dados do Pedido</legend>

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
              onChange={(e) =>
                atualizarCampo("tipoAtendimento", e.target.value)
              }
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
          </fieldset>

          {/* === ITENS DO PEDIDO === */}
          <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
            <legend>Itens do Pedido</legend>

            {itens.length > 0 && (
              <table
                border="1"
                style={{
                  marginBottom: "12px",
                  borderCollapse: "collapse",
                  width: "100%",
                }}
              >
                <thead>
                  <tr>
                    <th>ID Item</th>
                    <th>Produto</th>
                    <th>Quantidade</th>
                    <th>Valor Parcial</th>
                    <th>Observações</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {itens.map((item, idx) => (
                    <tr key={item.idItem ?? `novo-${idx}`}>
                      <td>{item.idItem ?? "Novo"}</td>
                      <td>
                        <select
                          value={item.idProduto}
                          onChange={(e) =>
                            atualizarItem(idx, "idProduto", e.target.value)
                          }
                        >
                          {produtos.map((p) => (
                            <option key={p.idProduto} value={p.idProduto}>
                              #{p.idProduto} - {p.nome}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          value={item.quantidade}
                          onChange={(e) =>
                            atualizarItem(idx, "quantidade", e.target.value)
                          }
                        />
                      </td>
                      <td>R$ {Number(item.valorParcial || 0).toFixed(2)}</td>
                      <td>
                        <input
                          type="text"
                          value={item.observacoes ?? ""}
                          onChange={(e) =>
                            atualizarItem(idx, "observacoes", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleRemoverItem(idx)}
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div>
              <strong>Adicionar novo item: </strong>
              <select
                value={novoIdProduto}
                onChange={(e) => setNovoIdProduto(e.target.value)}
              >
                <option value="">Selecione um produto...</option>
                {produtos.map((p) => (
                  <option key={p.idProduto} value={p.idProduto}>
                    #{p.idProduto} - {p.nome} (R${" "}
                    {p.precoUnidade ?? p.precoFinal})
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={novaQtd}
                onChange={(e) => setNovaQtd(e.target.value)}
                style={{ width: "60px", marginLeft: "8px" }}
              />
              <input
                type="text"
                value={novaObs}
                onChange={(e) => setNovaObs(e.target.value)}
                placeholder="Observações"
                style={{ marginLeft: "8px" }}
              />
              <button
                type="button"
                onClick={handleAdicionarItem}
                style={{ marginLeft: "8px" }}
              >
                + Adicionar item
              </button>
            </div>
          </fieldset>

          {/* === PAGAMENTOS DO PEDIDO === */}
          <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
            <legend>Pagamentos do Pedido</legend>

            {pagamentos.length > 0 && (
              <table
                border="1"
                style={{
                  marginBottom: "12px",
                  borderCollapse: "collapse",
                  width: "100%",
                }}
              >
                <thead>
                  <tr>
                    <th>ID Pagamento</th>
                    <th>Valor Pago</th>
                    <th>Data</th>
                    <th>Comprovante</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {pagamentos.map((pag, idx) => (
                    <tr key={pag.idPagamento ?? `novo-pag-${idx}`}>
                      <td>{pag.idPagamento ?? "Novo"}</td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={pag.valorPago}
                          onChange={(e) =>
                            atualizarPagamento(idx, "valorPago", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={pag.dataPagamento}
                          onChange={(e) =>
                            atualizarPagamento(
                              idx,
                              "dataPagamento",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={pag.comprovante ?? ""}
                          onChange={(e) =>
                            atualizarPagamento(
                              idx,
                              "comprovante",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleRemoverPagamento(idx)}
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div>
              <strong>Adicionar novo pagamento: </strong>
              <input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="Valor (R$)"
                value={novoValorPago}
                onChange={(e) => setNovoValorPago(e.target.value)}
              />
              <input
                type="date"
                value={novaDataPagamento}
                onChange={(e) => setNovaDataPagamento(e.target.value)}
                style={{ marginLeft: "8px" }}
              />
              <input
                type="text"
                placeholder="Comprovante"
                value={novoComprovante}
                onChange={(e) => setNovoComprovante(e.target.value)}
                style={{ marginLeft: "8px" }}
              />
              <button
                type="button"
                onClick={handleAdicionarPagamento}
                style={{ marginLeft: "8px" }}
              >
                + Adicionar pagamento
              </button>
            </div>
          </fieldset>

          <p>
            <strong>Total do Pedido:</strong> R${" "}
            {valorTotalCalculado.toFixed(2)} | <strong>Total Pago:</strong> R${" "}
            {valorPagoCalculado.toFixed(2)}
          </p>

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => {
              setPedidoSelecionado(null);
              setItens([]);
              setPagamentos([]);
            }}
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
