import { useState } from "react";

export default function ConsultarClientes() {
  const [tipoConsulta, setTipoConsulta] = useState("todos"); // "id" | "nome" | "todos"
  const [valorBusca, setValorBusca] = useState("");
  const [clientes, setClientes] = useState([]);
  const [mensagem, setMensagem] = useState("");

  const handleTrocarTipo = (novoTipo) => {
    setTipoConsulta(novoTipo);
    setValorBusca("");
    setMensagem("");
  };

  const handleConsultar = async (e) => {
    e.preventDefault();
    setMensagem("");

    // Monta a URL conforme o radio selecionado
    let url = "http://localhost:8080/api/clientes";
    if (tipoConsulta === "id") {
      url += `?id=${encodeURIComponent(valorBusca)}`;
    } else if (tipoConsulta === "nome") {
      url += `?nome=${encodeURIComponent(valorBusca)}`;
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setClientes(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum cliente encontrado.");
        }
      } else {
        setClientes([]);
        setMensagem("Erro ao consultar clientes.");
      }
    } catch (error) {
      console.error("Erro na consulta:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  return (
    <div>
      <h1>CONSULTAR CLIENTES</h1>

      <form onSubmit={handleConsultar}>
        {/* Grupo de Radios */}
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

        {/* Input condicional para ID ou Nome */}
        {tipoConsulta !== "todos" && (
          <div style={{ marginTop: "12px" }}>
            <label htmlFor="campoBusca">
              {tipoConsulta === "id" ? "ID do Cliente: " : "Nome do Cliente: "}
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

      {/* Tabela de Resultados */}
      {clientes.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Data Cadastro</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cli, index) => (
              <tr key={cli.idCliente ?? index}>
                <td>{cli.idCliente}</td>
                <td>{cli.nome}</td>
                <td>{cli.telefone}</td>
                <td>{cli.dataCadastro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}