import { useState, useEffect } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function CadastrarPedido() {
  const { funcionario } = useAuth();
  const hoje = new Date().toISOString().split("T")[0];

  // Dados do Pedido
  const [idCliente, setIdCliente] = useState("");
  const [dataAgendada, setDataAgendada] = useState("");
  const [horaAgendada, setHoraAgendada] = useState("");
  const [status, setStatus] = useState("PENDENTE");
  const [tipoAtendimento, setTipoAtendimento] = useState("RETIRADA");
  const [endereco, setEndereco] = useState("");
  const [detalhesEspecificos, setDetalhesEspecificos] = useState("");

  // Listas de apoio da API
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);

  // === Itens do Pedido (Rascunho + Lista) ===
  const [itens, setItens] = useState([]);
  const [idProduto, setIdProduto] = useState("");
  const [quantidade, setQuantidade] = useState("1");
  const [observacoes, setObservacoes] = useState("");

  // === Pagamentos (Rascunho + Lista) ===
  const [pagamentos, setPagamentos] = useState([]);
  const [valorPagoInput, setValorPagoInput] = useState("");
  const [dataPagamentoInput, setDataPagamentoInput] = useState(hoje);
  const [comprovanteInput, setComprovanteInput] = useState("");

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/clientes")
      .then((res) => (res.ok ? res.json() : []))
      .then((lista) =>
        setClientes(Array.isArray(lista) ? lista.filter(Boolean) : []),
      )
      .catch(() => {});

    fetch("http://localhost:8080/api/produtos")
      .then((res) => (res.ok ? res.json() : []))
      .then((lista) =>
        setProdutos(Array.isArray(lista) ? lista.filter(Boolean) : []),
      )
      .catch(() => {});
  }, []);

  // Adicionar item na lista local
  const handleAdicionarItem = () => {
    if (!idProduto || parseInt(quantidade, 10) < 1) {
      setMensagem("Selecione um produto e informe uma quantidade válida.");
      return;
    }

    const prod = produtos.find((p) => p.idProduto === parseInt(idProduto, 10));
    const precoBase = prod ? (prod.precoUnidade ?? prod.precoFinal ?? 0) : 0;
    const qtdNum = parseInt(quantidade, 10);

    const novoItem = {
      idProduto: parseInt(idProduto, 10),
      nomeProduto: prod ? prod.nome : `Produto #${idProduto}`,
      quantidade: qtdNum,
      valorParcial: Number((precoBase * qtdNum).toFixed(2)),
      observacoes,
    };

    setItens((prev) => [...prev, novoItem]);
    setIdProduto("");
    setQuantidade("1");
    setObservacoes("");
    setMensagem("");
  };

  const handleRemoverItem = (index) => {
    setItens((prev) => prev.filter((_, i) => i !== index));
  };

  // Adicionar pagamento na lista local
  const handleAdicionarPagamento = () => {
    const valorNum = parseFloat(valorPagoInput);
    if (isNaN(valorNum) || valorNum <= 0 || !dataPagamentoInput) {
      setMensagem("Informe um valor válido e a data do pagamento.");
      return;
    }

    const novoPagamento = {
      valorPago: Number(valorNum.toFixed(2)),
      dataPagamento: dataPagamentoInput,
      comprovante: comprovanteInput,
    };

    setPagamentos((prev) => [...prev, novoPagamento]);
    setValorPagoInput("");
    setDataPagamentoInput(hoje);
    setComprovanteInput("");
    setMensagem("");
  };

  const handleRemoverPagamento = (index) => {
    setPagamentos((prev) => prev.filter((_, i) => i !== index));
  };

  // Totais calculados automaticamente
  const valorTotalCalculado = itens.reduce(
    (acc, item) => acc + item.valorParcial,
    0,
  );
  const valorPagoCalculado = pagamentos.reduce(
    (acc, pag) => acc + pag.valorPago,
    0,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (itens.length === 0) {
      setMensagem("Adicione pelo menos um item ao pedido antes de finalizar.");
      return;
    }

    const payload = {
      idCliente: parseInt(idCliente, 10),
      idFuncionario: funcionario?.idFuncionario,
      dataAgendada,
      horaAgendada:
        horaAgendada.length === 5 ? `${horaAgendada}:00` : horaAgendada,
      valorTotal: Number(valorTotalCalculado.toFixed(2)),
      valorPago: Number(valorPagoCalculado.toFixed(2)),
      status,
      tipoAtendimento,
      endereco: tipoAtendimento === "ENTREGA" ? endereco : "",
      detalhesEspecificos,
      itensPedido: itens.map(({ nomeProduto, ...rest }) => rest),
      pagamentos,
    };

    try {
      const response = await fetch("http://localhost:8080/api/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setMensagem("Pedido, itens e pagamentos cadastrados com sucesso!");
        setIdCliente("");
        setDataAgendada("");
        setHoraAgendada("");
        setStatus("PENDENTE");
        setTipoAtendimento("RETIRADA");
        setEndereco("");
        setDetalhesEspecificos("");
        setItens([]);
        setPagamentos([]);
      } else {
        setMensagem("Erro ao cadastrar pedido. Verifique os dados informados.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>CADASTRAR PEDIDO</h1>
      <p>
        <strong>Atendente:</strong> {funcionario?.nomeFuncionario} (#
        {funcionario?.idFuncionario})
      </p>

      <form onSubmit={handleSubmit}>
        {/* === SEÇÃO 1: DADOS DO PEDIDO === */}
        <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
          <legend>Dados do Pedido</legend>

          <label htmlFor="idCliente">Cliente: </label>
          {clientes.length > 0 ? (
            <select
              id="idCliente"
              value={idCliente}
              onChange={(e) => setIdCliente(e.target.value)}
              required
            >
              <option value="">Selecione um cliente...</option>
              {clientes.map((c) => (
                <option key={c.idCliente} value={c.idCliente}>
                  #{c.idCliente} - {c.nome}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="idCliente"
              type="number"
              min="1"
              value={idCliente}
              onChange={(e) => setIdCliente(e.target.value)}
              required
            />
          )}
          <br />

          <label htmlFor="dataAgendada">Data Agendada: </label>
          <input
            id="dataAgendada"
            type="date"
            value={dataAgendada}
            onChange={(e) => setDataAgendada(e.target.value)}
            required
          />
          <br />

          <label htmlFor="horaAgendada">Hora Agendada: </label>
          <input
            id="horaAgendada"
            type="time"
            value={horaAgendada}
            onChange={(e) => setHoraAgendada(e.target.value)}
            required
          />
          <br />

          <label htmlFor="status">Status: </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="PENDENTE">Pendente</option>
            <option value="CONFIRMADO">Confirmado</option>
            <option value="CONCLUIDO">Concluído</option>
          </select>
          <br />

          <label htmlFor="tipoAtendimento">Tipo de Atendimento: </label>
          <select
            id="tipoAtendimento"
            value={tipoAtendimento}
            onChange={(e) => {
              setTipoAtendimento(e.target.value);
              if (e.target.value !== "ENTREGA") setEndereco("");
            }}
          >
            <option value="RETIRADA">Retirada</option>
            <option value="ENTREGA">Entrega</option>
          </select>
          <br />

          {tipoAtendimento === "ENTREGA" && (
            <>
              <label htmlFor="endereco">Endereço de Entrega: </label>
              <input
                id="endereco"
                type="text"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />
              <br />
            </>
          )}

          <label htmlFor="detalhesEspecificos">Detalhes Específicos: </label>
          <input
            id="detalhesEspecificos"
            type="text"
            value={detalhesEspecificos}
            onChange={(e) => setDetalhesEspecificos(e.target.value)}
            placeholder="Opcional"
          />
        </fieldset>

        {/* === SEÇÃO 2: ITENS DO PEDIDO === */}
        <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
          <legend>Itens do Pedido</legend>

          <label htmlFor="idProduto">Produto: </label>
          {produtos.length > 0 ? (
            <select
              id="idProduto"
              value={idProduto}
              onChange={(e) => setIdProduto(e.target.value)}
            >
              <option value="">Selecione um produto...</option>
              {produtos.map((p) => (
                <option key={p.idProduto} value={p.idProduto}>
                  #{p.idProduto} - {p.nome} (R$ {p.precoUnidade ?? p.precoFinal}
                  )
                </option>
              ))}
            </select>
          ) : (
            <input
              id="idProduto"
              type="number"
              min="1"
              value={idProduto}
              onChange={(e) => setIdProduto(e.target.value)}
              placeholder="ID do Produto"
            />
          )}
          <br />

          <label htmlFor="quantidade">Quantidade: </label>
          <input
            id="quantidade"
            type="number"
            min="1"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
          <br />

          <label htmlFor="observacoes">Observações: </label>
          <input
            id="observacoes"
            type="text"
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            placeholder="Opcional"
          />
          <br />

          <button
            type="button"
            onClick={handleAdicionarItem}
            style={{ marginTop: "8px" }}
          >
            + Adicionar item
          </button>

          {itens.length > 0 && (
            <table
              border="1"
              style={{
                marginTop: "12px",
                borderCollapse: "collapse",
                width: "100%",
              }}
            >
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Qtd</th>
                  <th>Valor Parcial</th>
                  <th>Observações</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {itens.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.nomeProduto}</td>
                    <td>{item.quantidade}</td>
                    <td>R$ {item.valorParcial.toFixed(2)}</td>
                    <td>{item.observacoes || "-"}</td>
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
        </fieldset>

        {/* === SEÇÃO 3: PAGAMENTOS (OPCIONAL) === */}
        <fieldset style={{ padding: "12px", marginBottom: "16px" }}>
          <legend>Pagamentos (opcional)</legend>

          <label htmlFor="valorPagoInput">Valor Pago (R$): </label>
          <input
            id="valorPagoInput"
            type="number"
            step="0.01"
            min="0.01"
            value={valorPagoInput}
            onChange={(e) => setValorPagoInput(e.target.value)}
          />
          <br />

          <label htmlFor="dataPagamentoInput">Data do Pagamento: </label>
          <input
            id="dataPagamentoInput"
            type="date"
            value={dataPagamentoInput}
            onChange={(e) => setDataPagamentoInput(e.target.value)}
          />
          <br />

          <label htmlFor="comprovanteInput">Comprovante: </label>
          <input
            id="comprovanteInput"
            type="text"
            value={comprovanteInput}
            onChange={(e) => setComprovanteInput(e.target.value)}
            placeholder="PIX, NSU ou observação"
          />
          <br />

          <button
            type="button"
            onClick={handleAdicionarPagamento}
            style={{ marginTop: "8px" }}
          >
            + Adicionar pagamento
          </button>

          {pagamentos.length > 0 && (
            <table
              border="1"
              style={{
                marginTop: "12px",
                borderCollapse: "collapse",
                width: "100%",
              }}
            >
              <thead>
                <tr>
                  <th>Valor Pago</th>
                  <th>Data</th>
                  <th>Comprovante</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {pagamentos.map((pag, idx) => (
                  <tr key={idx}>
                    <td>R$ {pag.valorPago.toFixed(2)}</td>
                    <td>{pag.dataPagamento}</td>
                    <td>{pag.comprovante || "-"}</td>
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
        </fieldset>

        <p>
          <strong>Total do Pedido:</strong> R$ {valorTotalCalculado.toFixed(2)}{" "}
          | <strong>Total Pago:</strong> R$ {valorPagoCalculado.toFixed(2)}
        </p>

        <button type="submit" style={{ marginTop: "8px" }}>
          Cadastrar pedido completo
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}
