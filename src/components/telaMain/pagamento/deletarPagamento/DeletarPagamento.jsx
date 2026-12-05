import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function DeletarPagamento() {
  const { funcionario } = useAuth();
  const [idPagamento, setIdPagamento] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (
      !window.confirm(
        `Tem certeza que deseja excluir o pagamento de ID ${idPagamento}?`,
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/pagamentos?id=${encodeURIComponent(idPagamento)}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
          },
        },
      );

      if (response.ok) {
        setMensagem(`Pagamento #${idPagamento} removido com sucesso!`);
        setIdPagamento("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum pagamento encontrado com o ID ${idPagamento}.`);
      } else {
        setMensagem("Erro ao deletar pagamento.");
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR PAGAMENTO</h1>

      <form onSubmit={handleDeletar}>
        <label htmlFor="idPagamento">ID do Pagamento: </label>
        <input
          id="idPagamento"
          type="number"
          min="1"
          value={idPagamento}
          onChange={(e) => setIdPagamento(e.target.value)}
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir pagamento
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
