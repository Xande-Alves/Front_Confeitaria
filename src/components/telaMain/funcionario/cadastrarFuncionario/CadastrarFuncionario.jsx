import { useState } from "react";

export default function CadastrarFuncionario() {
  const [nomeFuncionario, setNomeFuncionario] = useState("");
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [cargo, setCargo] = useState("ATENDENTE");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    const novoFuncionario = {
      nomeFuncionario,
      login,
      senha,
      cargo,
    };

    try {
      const response = await fetch("http://localhost:8080/api/funcionarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoFuncionario),
      });

      if (response.ok) {
        setMensagem("Funcionário cadastrado com sucesso!");
        setNomeFuncionario("");
        setLogin("");
        setSenha("");
        setCargo("ATENDENTE");
      } else {
        setMensagem("Erro ao cadastrar funcionário.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>CADASTRAR FUNCIONÁRIO</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nomeFuncionario">Nome: </label>
        <input
          id="nomeFuncionario"
          type="text"
          value={nomeFuncionario}
          onChange={(e) => setNomeFuncionario(e.target.value)}
          required
        />
        <br />

        <label htmlFor="login">Login: </label>
        <input
          id="login"
          type="text"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
        />
        <br />

        <label htmlFor="senha">Senha: </label>
        <input
          id="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <br />

        <label htmlFor="cargo">Cargo: </label>
        <select
          id="cargo"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
        >
          <option value="ATENDENTE">Atendente</option>
          <option value="GERENTE">Gerente</option>
        </select>
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Cadastrar funcionário
        </button>
        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}