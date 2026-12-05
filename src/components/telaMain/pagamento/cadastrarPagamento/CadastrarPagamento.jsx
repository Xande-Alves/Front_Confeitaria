import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function CadastrarPagamento() {
  const { funcionario } = useAuth();
  const hoje = new Date().toISOString().split("T")[0];

  const [idPedido, setIdPedido] = useState("");
  const [valorPago, setValorPago] = useState("");
  const [dataPagamento, setDataPagamento] = useState(hoje);
  const [comprovante, setComprovante] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    const novoPagamento = {
      idPedido: parseInt(idPedido, 10),
      valorPago: parseFloat(valorPago),
      dataPagamento,
      comprovante,
    };

    try {
      const response = await fetch("http://localhost:8080/api/pagamentos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify(novoPagamento),
      });

      if (response.ok) {
        setMensagem("Pagamento registrado com sucesso!");
        setIdPedido("");
        setValorPago("");
        setDataPagamento(hoje);
        setComprovante("");
      } else {
        setMensagem("Erro ao registrar pagamento. Verifique se o ID do Pedido existe.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>CADASTRAR PAGAMENTO</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="idPedido">ID do Pedido: </label>
        <input
          id="idPedido"
          type="number"
          min="1"
          value={idPedido}
          onChange={(e) => setIdPedido(e.target.value)}
          required
        />
        <br />

        <label htmlFor="valorPago">Valor Pago (R$): </label>
        <input
          id="valorPago"
          type="number"
          step="0.01"
          min="0.01"
          value={valorPago}
          onChange={(e) => setValorPago(e.target.value)}
          required
        />
        <br />

        <label htmlFor="dataPagamento">Data do Pagamento: </label>
        <input
          id="dataPagamento"
          type="date"
          value={dataPagamento}
          onChange={(e) => setDataPagamento(e.target.value)}
          required
        />
        <br />

        <label htmlFor="comprovante">Comprovante: </label>
        <input
          id="comprovante"
          type="text"
          value={comprovante}
          onChange={(e) => setComprovante(e.target.value)}
          placeholder="Código PIX, NSU, link ou observação"
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Registrar pagamento
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}