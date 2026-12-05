import { useState } from "react";

export default function DeletarItemPedido() {
  const [idItem, setIdItem] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (!window.confirm(`Tem certeza que deseja excluir o item de ID ${idItem}?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/itens-pedido?id=${encodeURIComponent(idItem)}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setMensagem(`Item #${idItem} removido com sucesso!`);
        setIdItem("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum item encontrado com o ID ${idItem}.`);
      } else {
        setMensagem("Erro ao deletar item do pedido.");
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR ITEM DO PEDIDO</h1>

      <form onSubmit={handleDeletar}>
        <label htmlFor="idItem">ID do Item: </label>
        <input
          id="idItem"
          type="number"
          min="1"
          value={idItem}
          onChange={(e) => setIdItem(e.target.value)}
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir item
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}