import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

export default function DeletarPedido() {
  const { funcionario } = useAuth();
  const [idPedido, setIdPedido] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (
      !window.confirm(
        `Tem certeza que deseja excluir o pedido de ID ${idPedido}?`,
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/pedidos?id=${encodeURIComponent(idPedido)}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
          },
        },
      );

      if (response.ok) {
        setMensagem(`Pedido #${idPedido} removido com sucesso!`);
        setIdPedido("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum pedido encontrado com o ID ${idPedido}.`);
      } else {
        setMensagem(
          "Erro ao deletar pedido. Verifique se existem itens ou pagamentos vinculados.",
        );
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR PEDIDO</h1>

      <form onSubmit={handleDeletar}>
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

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir pedido
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
