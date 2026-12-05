import { useState, useEffect } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function CadastrarPedido() {
  const { funcionario } = useAuth();
  const [idCliente, setIdCliente] = useState("");
  const [dataAgendada, setDataAgendada] = useState("");
  const [horaAgendada, setHoraAgendada] = useState("");
  const [valorTotal, setValorTotal] = useState("0.00");
  const [valorPago, setValorPago] = useState("0.00");
  const [status, setStatus] = useState("PENDENTE");
  const [tipoAtendimento, setTipoAtendimento] = useState("RETIRADA");
  const [endereco, setEndereco] = useState("");
  const [detalhesEspecificos, setDetalhesEspecificos] = useState("");

  const [clientes, setClientes] = useState([]);
  const [mensagem, setMensagem] = useState("");

  // Carrega clientes e funcionários para facilitar a seleção
  useEffect(() => {
    fetch("http://localhost:8080/api/clientes")
      .then((res) => (res.ok ? res.json() : []))
      .then(setClientes)
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    const novoPedido = {
      idCliente: parseInt(idCliente, 10),
      idFuncionario: funcionario?.idFuncionario,
      dataAgendada,
      horaAgendada:
        horaAgendada.length === 5 ? `${horaAgendada}:00` : horaAgendada,
      valorTotal: parseFloat(valorTotal),
      valorPago: parseFloat(valorPago),
      status,
      tipoAtendimento,
      endereco: tipoAtendimento === "ENTREGA" ? endereco : "",
      detalhesEspecificos,
    };

    try {
      const response = await fetch("http://localhost:8080/api/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify(novoPedido),
      });

      if (response.ok) {
        setMensagem("Pedido cadastrado com sucesso!");
        setIdCliente("");
        setDataAgendada("");
        setHoraAgendada("");
        setValorTotal("0.00");
        setValorPago("0.00");
        setStatus("PENDENTE");
        setTipoAtendimento("RETIRADA");
        setEndereco("");
        setDetalhesEspecificos("");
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

      <form onSubmit={handleSubmit}>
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

        <label htmlFor="valorTotal">Valor Total (R$): </label>
        <input
          id="valorTotal"
          type="number"
          step="0.01"
          min="0"
          value={valorTotal}
          onChange={(e) => setValorTotal(e.target.value)}
          required
        />
        <br />

        <label htmlFor="valorPago">Valor Pago Inicial (R$): </label>
        <input
          id="valorPago"
          type="number"
          step="0.01"
          min="0"
          value={valorPago}
          onChange={(e) => setValorPago(e.target.value)}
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
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Cadastrar pedido
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}
