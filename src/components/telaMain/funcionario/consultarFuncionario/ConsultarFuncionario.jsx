import { useState } from "react";

export default function ConsultarFuncionarios() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "nome" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [funcionarios, setFuncionarios] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca("");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    let url = "http://localhost:8080/api/funcionarios";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "nome") {
      url += `?nome=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setFuncionarios(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum funcionário encontrado.");
        }
      } else {
        setFuncionarios([]);
        setMensagem("Erro ao consultar funcionários.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>CONSULTAR FUNCIONÁRIOS</h1>

      <form onSubmit={handleConsultar}>
        <div>
          <label>
            <input
              type="radio"
              name="tipoConsulta"
              value="id"
              checked={tipoConsulta === "id"}
              onChange={() => handleTrocarTipo("id")}
            />
            Por ID
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="nome"
              checked={tipoConsulta === "nome"}
              onChange={() => handleTrocarTipo("nome")}
            />
            Por nome
          </label>

          <label style={{ marginLeft: "16px" }}>
            <input
              type="radio"
              name="tipoConsulta"
              value="todos"
              checked={tipoConsulta === "todos"}
              onChange={() => handleTrocarTipo("todos")}
            />
            Listar todos
          </label>
        </div>

        {tipoConsulta !== "todos" && (
          <div style={{ marginTop: "12px" }}>
            <label htmlFor="campoBusca">
              {tipoConsulta === "id" ? "ID do Funcionário: " : "Nome do Funcionário: "}
            </label>
            <input
              id="campoBusca"
              type={tipoConsulta === "id" ? "number" : "text"}
              min={tipoConsulta === "id" ? "1" : undefined}
              value={valorBusca}
              onChange={(e) => setValorBusca(e.target.value)}
              required
            />
          </div>
        )}

        <button type="submit" style={{ marginTop: "12px" }}>
          Consultar
        </button>
      </form>

      {funcionarios.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Login</th>
              <th>Cargo</th>
            </tr>
          </thead>
          <tbody>
            {funcionarios.map((func, index) => (
              <tr key={func.idFuncionario ?? index}>
                <td>{func.idFuncionario}</td>
                <td>{func.nomeFuncionario}</td>
                <td>{func.login}</td>
                <td>{func.cargo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}