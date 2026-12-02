import { useState } from "react";

export default function DeletarCliente() {
  const [idCliente, setIdCliente] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (!window.confirm(`Tem certeza que deseja excluir o cliente de ID ${idCliente}?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/clientes?id=${encodeURIComponent(idCliente)}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setMensagem(`Cliente #${idCliente} removido com sucesso!`);
        setIdCliente("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum cliente encontrado com o ID ${idCliente}.`);
      } else {
        setMensagem("Erro ao deletar cliente. Verifique se existem registros vinculados a ele.");
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR CLIENTE</h1>

      <form onSubmit={handleDeletar}>
        <label htmlFor="idCliente">ID do Cliente: </label>
        <input
          id="idCliente"
          type="number"
          min="1"
          value={idCliente}
          onChange={(e) => setIdCliente(e.target.value)}
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir cliente
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}