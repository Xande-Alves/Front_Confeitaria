import { useState } from "react";

export default function AtualizarFuncionario() {
  const [termoBusca, setTermoBusca] = useState("");
  const [funcionarios, setFuncionarios] = useState([]);
  const [funcionarioSelecionado, setFuncionarioSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setFuncionarioSelecionado(null);

    try {
      const url = `http://localhost:8080/api/funcionarios?nome=${encodeURIComponent(termoBusca)}`;
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setFuncionarios(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum funcionário encontrado com esse nome.");
        }
      } else {
        setMensagem("Erro ao buscar funcionários.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const handleSelecionarLinha = (func) => {
    // Limpa a senha na tela para só alterar caso o usuário digite uma nova
    setFuncionarioSelecionado({ ...func, senha: "" });
    setMensagem("");
  };

  const handleAtualizar = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/funcionarios", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idFuncionario: funcionarioSelecionado.idFuncionario,
          nomeFuncionario: funcionarioSelecionado.nomeFuncionario,
          login: funcionarioSelecionado.login,
          senha: funcionarioSelecionado.senha,
          cargo: funcionarioSelecionado.cargo,
        }),
      });

      if (response.ok) {
        setMensagem("Funcionário atualizado com sucesso!");
        setFuncionarios((prev) =>
          prev.map((f) =>
            f.idFuncionario === funcionarioSelecionado.idFuncionario
              ? { ...funcionarioSelecionado, senha: "" }
              : f
          )
        );
        setFuncionarioSelecionado(null);
      } else {
        setMensagem("Não foi possível atualizar o funcionário.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR FUNCIONÁRIO</h1>

      <form onSubmit={handleBuscar}>
        <label htmlFor="buscaNome">Buscar por nome: </label>
        <input
          id="buscaNome"
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Digite o nome do funcionário..."
        />
        <button type="submit">Buscar</button>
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
              <tr
                key={func.idFuncionario ?? index}
                onClick={() => handleSelecionarLinha(func)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    funcionarioSelecionado?.idFuncionario === func.idFuncionario
                      ? "#e0f2fe"
                      : "transparent",
                }}
              >
                <td>{func.idFuncionario}</td>
                <td>{func.nomeFuncionario}</td>
                <td>{func.login}</td>
                <td>{func.cargo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {funcionarioSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>Editando Funcionário #{funcionarioSelecionado.idFuncionario}</h2>

          <label htmlFor="editNome">Nome: </label>
          <input
            id="editNome"
            type="text"
            value={funcionarioSelecionado.nomeFuncionario}
            onChange={(e) =>
              setFuncionarioSelecionado({
                ...funcionarioSelecionado,
                nomeFuncionario: e.target.value,
              })
            }
            required
          />
          <br />

          <label htmlFor="editLogin">Login: </label>
          <input
            id="editLogin"
            type="text"
            value={funcionarioSelecionado.login}
            onChange={(e) =>
              setFuncionarioSelecionado({
                ...funcionarioSelecionado,
                login: e.target.value,
              })
            }
            required
          />
          <br />

          <label htmlFor="editSenha">Nova Senha (opcional): </label>
          <input
            id="editSenha"
            type="password"
            value={funcionarioSelecionado.senha}
            placeholder="Deixe em branco para manter"
            onChange={(e) =>
              setFuncionarioSelecionado({
                ...funcionarioSelecionado,
                senha: e.target.value,
              })
            }
          />
          <br />

          <label htmlFor="editCargo">Cargo: </label>
          <select
            id="editCargo"
            value={funcionarioSelecionado.cargo}
            onChange={(e) =>
              setFuncionarioSelecionado({
                ...funcionarioSelecionado,
                cargo: e.target.value,
              })
            }
          >
            <option value="ATENDENTE">Atendente</option>
            <option value="GERENTE">Gerente</option>
          </select>
          <br />

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => setFuncionarioSelecionado(null)}
            style={{ marginLeft: "8px" }}
          >
            Cancelar
          </button>
        </form>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}