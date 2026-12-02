import s from "./CadastrarCliente.module.css";
import { useState } from "react";

export default function CadastrarCliente() {
  const [tipoSubmenu, setTipoSubmenu] = useState("nenhum");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita o recarregamento da página

    const novoCliente = {
      nome: nome,
      telefone: telefone
    };

    try {
      const response = await fetch("http://localhost:8080/api/clientes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoCliente),
      });

      if (response.ok) {
        setMensagem("Cliente cadastrado com sucesso!");
        setNome("");
        setTelefone("");
      } else {
        setMensagem("Erro ao cadastrar cliente.");
      }
    } catch (error) {
      console.error("Erro de conexão com o servidor:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div className={s.cadastrarCli}>
      <form className={s.formCli} onSubmit={handleSubmit}>
        <h1>CADASTRAR CLIENTE</h1>
        
        <label htmlFor="nome">Nome: </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <br />

        <label htmlFor="telefone">Telefone: </label>
        <input
          id="telefone"
          type="tel"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />
        <br />

        <button type="submit">Cadastrar cliente</button>
        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}