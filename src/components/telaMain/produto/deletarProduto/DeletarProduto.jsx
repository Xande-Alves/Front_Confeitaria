import { useState } from "react";

export default function DeletarProduto() {
  const [idProduto, setIdProduto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (!window.confirm(`Tem certeza que deseja excluir o produto de ID ${idProduto}?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/produtos?id=${encodeURIComponent(idProduto)}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setMensagem(`Produto #${idProduto} removido com sucesso!`);
        setIdProduto("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum produto encontrado com o ID ${idProduto}.`);
      } else {
        setMensagem("Erro ao deletar produto. Verifique se ele está vinculado a algum pedido.");
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR PRODUTO</h1>

      <form onSubmit={handleDeletar}>
        <label htmlFor="idProduto">ID do Produto: </label>
        <input
          id="idProduto"
          type="number"
          min="1"
          value={idProduto}
          onChange={(e) => setIdProduto(e.target.value)}
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir produto
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}