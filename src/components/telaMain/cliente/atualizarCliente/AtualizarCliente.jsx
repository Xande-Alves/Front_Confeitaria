import { useState } from "react";

export default function AtualizarCliente() {
  const [termoBusca, setTermoBusca] = useState("");
  const [clientes, setClientes] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  // 1. Consulta o GET /api/clientes?nome=...
  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setClienteSelecionado(null); // Fecha o form se fizer nova busca

    try {
      const url = `http://localhost:8080/api/clientes?nome=${encodeURIComponent(termoBusca)}`;
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setClientes(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum cliente encontrado com esse nome.");
        }
      } else {
        setMensagem("Erro ao buscar clientes.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  // 2. Abre o formulário preenchido com os dados da linha clicada
  const handleSelecionarLinha = (cliente) => {
    setClienteSelecionado({ ...cliente }); // Cria uma cópia para editar sem alterar a tabela antes de salvar
    setMensagem("");
  };

  // 3. Envia o PUT /api/clientes com id, nome e telefone
  const handleAtualizar = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/clientes", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idCliente: clienteSelecionado.idCliente,
          nome: clienteSelecionado.nome,
          telefone: clienteSelecionado.telefone,
        }),
      });

      if (response.ok) {
        setMensagem("Cliente atualizado com sucesso!");
        // Atualiza a linha correspondente na lista renderizada na tela
        setClientes((prev) =>
          prev.map((c) =>
            c.id === clienteSelecionado.id ? clienteSelecionado : c,
          ),
        );
        setClienteSelecionado(null); // Fecha o formulário após salvar
      } else {
        setMensagem("Não foi possível atualizar o cliente.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR CLIENTE</h1>

      {/* Formulário de Pesquisa */}
      <form onSubmit={handleBuscar}>
        <label htmlFor="buscaNome">Buscar por nome: </label>
        <input
          id="buscaNome"
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Digite o nome do cliente..."
        />
        <button type="submit">Buscar</button>
      </form>

      {/* Tabela de Resultados */}
      {clientes.length > 0 && (
        <table
          border="1"
          style={{
            marginTop: "16px",
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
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
              <tr
                key={cli.idCliente ?? index}
                onClick={() => handleSelecionarLinha(cli)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    clienteSelecionado?.idCliente === cli.idCliente
                      ? "#e0f2fe"
                      : "transparent",
                }}
              >
                <td>{cli.idCliente}</td>
                <td>{cli.nome}</td>
                <td>{cli.telefone}</td>
                <td>{cli.dataCadastro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Formulário de Edição (abre apenas ao clicar em uma linha) */}
      {clienteSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>Editando Cliente #{clienteSelecionado.id}</h2>

          <label htmlFor="editNome">Nome: </label>
          <input
            id="editNome"
            type="text"
            value={clienteSelecionado.nome}
            onChange={(e) =>
              setClienteSelecionado({
                ...clienteSelecionado,
                nome: e.target.value,
              })
            }
            required
          />
          <br />

          <label htmlFor="editTelefone">Telefone: </label>
          <input
            id="editTelefone"
            type="tel"
            value={clienteSelecionado.telefone}
            onChange={(e) =>
              setClienteSelecionado({
                ...clienteSelecionado,
                telefone: e.target.value,
              })
            }
            required
          />
          <br />

          <button type="submit">Salvar alterações</button>
          <button type="button" onClick={() => setClienteSelecionado(null)}>
            Cancelar
          </button>
        </form>
      )}

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
