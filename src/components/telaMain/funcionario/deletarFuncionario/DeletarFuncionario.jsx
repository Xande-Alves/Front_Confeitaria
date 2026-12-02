import { useState } from "react";

export default function DeletarFuncionario() {
  const [idFuncionario, setIdFuncionario] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleDeletar = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (!window.confirm(`Tem certeza que deseja excluir o funcionário de ID ${idFuncionario}?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/funcionarios?id=${encodeURIComponent(idFuncionario)}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setMensagem(`Funcionário #${idFuncionario} removido com sucesso!`);
        setIdFuncionario("");
      } else if (response.status === 404) {
        setMensagem(`Nenhum funcionário encontrado com o ID ${idFuncionario}.`);
      } else {
        setMensagem("Erro ao deletar funcionário. Verifique se existem registros vinculados a ele.");
      }
    } catch (error) {
      console.error("Erro ao deletar:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>DELETAR FUNCIONÁRIO</h1>

      <form onSubmit={handleDeletar}>
        <label htmlFor="idFuncionario">ID do Funcionário: </label>
        <input
          id="idFuncionario"
          type="number"
          min="1"
          value={idFuncionario}
          onChange={(e) => setIdFuncionario(e.target.value)}
          required
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Excluir funcionário
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}