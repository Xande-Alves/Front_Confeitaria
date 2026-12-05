import { useState } from "react";
import { useAuth } from "../../../../contextos/autenticacao/ContextoAutenticacao";

const NOMES_TIPO = {
  GENERICO: "Produto Genérico",
  BEM_CASADO: "Bem-Casado",
  BOLO: "Bolo",
  BOLO_BOMBOM: "Bolo Bombom",
  BOMBOM: "Bombom",
  BRIGADEIRO: "Brigadeiro",
  PIRULITO_CHOCOLATE: "Pirulito de Chocolate",
};

export default function AtualizarProduto() {
  const { funcionario } = useAuth();
  const [termoBusca, setTermoBusca] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setProdutoSelecionado(null);

    try {
      const url = `http://localhost:8080/api/produtos?nome=${encodeURIComponent(termoBusca)}`;
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setProdutos(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum produto encontrado com esse nome.");
        }
      } else {
        setMensagem("Erro ao buscar produtos.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const handleSelecionarLinha = (prod) => {
    setProdutoSelecionado({ ...prod });
    setMensagem("");
  };

  const atualizarCampo = (campo, valor) => {
    setProdutoSelecionado((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const handleAtualizar = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/produtos", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Funcionario-Id": String(funcionario?.idFuncionario ?? ""),
        },
        body: JSON.stringify(produtoSelecionado),
      });

      if (response.ok) {
        setMensagem("Produto atualizado com sucesso!");
        setProdutos((prev) =>
          prev.map((p) =>
            p.idProduto === produtoSelecionado.idProduto ? produtoSelecionado : p
          )
        );
        setProdutoSelecionado(null);
      } else {
        setMensagem("Não foi possível atualizar o produto.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR PRODUTO</h1>

      <form onSubmit={handleBuscar}>
        <label htmlFor="buscaNome">Buscar por nome: </label>
        <input
          id="buscaNome"
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Digite o nome do produto..."
        />
        <button type="submit">Buscar</button>
      </form>

      {produtos.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Nome</th>
              <th>Descrição</th>
              <th>Preço Final</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((prod, index) => (
              <tr
                key={prod.idProduto ?? index}
                onClick={() => handleSelecionarLinha(prod)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    produtoSelecionado?.idProduto === prod.idProduto ? "#e0f2fe" : "transparent",
                }}
              >
                <td>{prod.idProduto}</td>
                <td>{NOMES_TIPO[prod.tipoProduto] ?? prod.tipoProduto}</td>
                <td>{prod.nome}</td>
                <td>{prod.descricao}</td>
                <td>R$ {prod.precoFinal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {produtoSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>
            Editando {NOMES_TIPO[produtoSelecionado.tipoProduto]} #{produtoSelecionado.idProduto}
          </h2>

          {/* Campos comuns */}
          <label htmlFor="editNome">Nome: </label>
          <input
            id="editNome"
            type="text"
            value={produtoSelecionado.nome}
            onChange={(e) => atualizarCampo("nome", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editDescricao">Descrição: </label>
          <input
            id="editDescricao"
            type="text"
            value={produtoSelecionado.descricao}
            onChange={(e) => atualizarCampo("descricao", e.target.value)}
            required
          />
          <br />

          <label htmlFor="editPrecoFinal">Preço Final (R$): </label>
          <input
            id="editPrecoFinal"
            type="number"
            step="0.01"
            min="0"
            value={produtoSelecionado.precoFinal}
            onChange={(e) => atualizarCampo("precoFinal", parseFloat(e.target.value))}
            required
          />
          <br />

          {/* === BEM_CASADO === */}
          {produtoSelecionado.tipoProduto === "BEM_CASADO" && (
            <>
              <label htmlFor="editPrecoUnidade">Preço por Unidade (R$): </label>
              <input
                id="editPrecoUnidade"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoUnidade ?? ""}
                onChange={(e) => atualizarCampo("precoUnidade", parseFloat(e.target.value))}
                required
              />
              <br />
            </>
          )}

          {/* === BOLO === */}
          {produtoSelecionado.tipoProduto === "BOLO" && (
            <>
              <label htmlFor="editDiametro">Diâmetro (cm): </label>
              <input
                id="editDiametro"
                type="number"
                step="0.1"
                min="0"
                value={produtoSelecionado.diametro ?? ""}
                onChange={(e) => atualizarCampo("diametro", parseFloat(e.target.value))}
                required
              />
              <br />

              <label htmlFor="editPeso">Peso (kg): </label>
              <input
                id="editPeso"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.peso ?? ""}
                onChange={(e) => atualizarCampo("peso", parseFloat(e.target.value))}
                required
              />
              <br />

              <label htmlFor="editTipoMassa">Tipo de Massa: </label>
              <select
                id="editTipoMassa"
                value={produtoSelecionado.tipoMassa ?? "BRANCA"}
                onChange={(e) => atualizarCampo("tipoMassa", e.target.value)}
              >
                <option value="BRANCA">Branca</option>
                <option value="CHOCOLATE">Chocolate</option>
              </select>
              <br />

              <label htmlFor="editTipoCobertura">Tipo de Cobertura: </label>
              <select
                id="editTipoCobertura"
                value={produtoSelecionado.tipoCobertura ?? "CHANTININHO"}
                onChange={(e) => atualizarCampo("tipoCobertura", e.target.value)}
              >
                <option value="CHANTININHO">Chantininho</option>
                <option value="GANACHE">Ganache</option>
              </select>
              <br />

              <label htmlFor="editAndares">Andares: </label>
              <input
                id="editAndares"
                type="number"
                min="1"
                value={produtoSelecionado.andares ?? 1}
                onChange={(e) => atualizarCampo("andares", parseInt(e.target.value, 10))}
                required
              />
              <br />

              <label htmlFor="editPrecoDiametro">Preço por Diâmetro (R$): </label>
              <input
                id="editPrecoDiametro"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoDiametro ?? ""}
                onChange={(e) => atualizarCampo("precoDiametro", parseFloat(e.target.value))}
                required
              />
              <br />

              <label htmlFor="editTipoRecheio">Tipo de Recheio: </label>
              <select
                id="editTipoRecheio"
                value={produtoSelecionado.tipoRecheio ?? "CHOCOLATE"}
                onChange={(e) => atualizarCampo("tipoRecheio", e.target.value)}
              >
                <option value="CHOCOLATE">Chocolate</option>
                <option value="MORANGO">Morango</option>
                <option value="DOCE_DE_LEITE">Doce de Leite</option>
              </select>
              <br />
            </>
          )}

          {/* === BOLO_BOMBOM === */}
          {produtoSelecionado.tipoProduto === "BOLO_BOMBOM" && (
            <>
              <label htmlFor="editTipoMassaBB">Tipo de Massa: </label>
              <select
                id="editTipoMassaBB"
                value={produtoSelecionado.tipoMassa ?? "BRANCA"}
                onChange={(e) => atualizarCampo("tipoMassa", e.target.value)}
              >
                <option value="BRANCA">Branca</option>
                <option value="CHOCOLATE">Chocolate</option>
              </select>
              <br />

              <label htmlFor="editTipoRecheioBB">Tipo de Recheio: </label>
              <select
                id="editTipoRecheioBB"
                value={produtoSelecionado.tipoRecheio ?? "CHOCOLATE"}
                onChange={(e) => atualizarCampo("tipoRecheio", e.target.value)}
              >
                <option value="CHOCOLATE">Chocolate</option>
                <option value="MORANGO">Morango</option>
                <option value="DOCE_DE_LEITE">Doce de Leite</option>
              </select>
              <br />

              <label htmlFor="editPrecoUnidadeBB">Preço por Unidade (R$): </label>
              <input
                id="editPrecoUnidadeBB"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoUnidade ?? ""}
                onChange={(e) => atualizarCampo("precoUnidade", parseFloat(e.target.value))}
                required
              />
              <br />
            </>
          )}

          {/* === BOMBOM === */}
          {produtoSelecionado.tipoProduto === "BOMBOM" && (
            <>
              <label htmlFor="editSaborBombom">Sabor do Bombom: </label>
              <select
                id="editSaborBombom"
                value={produtoSelecionado.saborBombom ?? "CHOCOLATE"}
                onChange={(e) => atualizarCampo("saborBombom", e.target.value)}
              >
                <option value="CHOCOLATE">Chocolate</option>
                <option value="CHOCOLATE_BRANCO">Chocolate Branco</option>
              </select>
              <br />

              <label htmlFor="editTipoRecheioBombom">Tipo de Recheio: </label>
              <select
                id="editTipoRecheioBombom"
                value={produtoSelecionado.tipoRecheio ?? "CHOCOLATE"}
                onChange={(e) => atualizarCampo("tipoRecheio", e.target.value)}
              >
                <option value="CHOCOLATE">Chocolate</option>
                <option value="MORANGO">Morango</option>
                <option value="DOCE_DE_LEITE">Doce de Leite</option>
              </select>
              <br />

              <label htmlFor="editPrecoUnidadeBombom">Preço por Unidade (R$): </label>
              <input
                id="editPrecoUnidadeBombom"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoUnidade ?? ""}
                onChange={(e) => atualizarCampo("precoUnidade", parseFloat(e.target.value))}
                required
              />
              <br />
            </>
          )}

          {/* === BRIGADEIRO (com regra de personalizado -> LEITE_NINHO) === */}
          {produtoSelecionado.tipoProduto === "BRIGADEIRO" && (
            <>
              <label htmlFor="editPersonalizado">
                <input
                  id="editPersonalizado"
                  type="checkbox"
                  checked={!!produtoSelecionado.personalizado}
                  onChange={(e) => {
                    const marcado = e.target.checked;
                    setProdutoSelecionado((prev) => ({
                      ...prev,
                      personalizado: marcado,
                      saborBrigadeiro: marcado ? "LEITE_NINHO" : prev.saborBrigadeiro,
                      tema: marcado ? prev.tema ?? "" : "",
                    }));
                  }}
                />
                Personalizado
              </label>
              <br />

              <label htmlFor="editSaborBrigadeiro">Sabor do Brigadeiro: </label>
              <select
                id="editSaborBrigadeiro"
                value={
                  produtoSelecionado.personalizado
                    ? "LEITE_NINHO"
                    : produtoSelecionado.saborBrigadeiro ?? "TRADICIONAL"
                }
                disabled={!!produtoSelecionado.personalizado}
                onChange={(e) => atualizarCampo("saborBrigadeiro", e.target.value)}
              >
                <option value="TRADICIONAL">Tradicional</option>
                <option value="COCO">Coco</option>
                <option value="AMENDOIM">Amendoim</option>
                <option value="CASADINHO">Casadinho</option>
                <option value="LEITE_NINHO">Leite Ninho</option>
              </select>
              <br />

              {produtoSelecionado.personalizado && (
                <>
                  <label htmlFor="editTema">Tema: </label>
                  <input
                    id="editTema"
                    type="text"
                    value={produtoSelecionado.tema ?? ""}
                    onChange={(e) => atualizarCampo("tema", e.target.value)}
                    required
                  />
                  <br />
                </>
              )}

              <label htmlFor="editPrecoUnidadeBrigadeiro">Preço por Unidade (R$): </label>
              <input
                id="editPrecoUnidadeBrigadeiro"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoUnidade ?? ""}
                onChange={(e) => atualizarCampo("precoUnidade", parseFloat(e.target.value))}
                required
              />
              <br />
            </>
          )}

          {/* === PIRULITO_CHOCOLATE === */}
          {produtoSelecionado.tipoProduto === "PIRULITO_CHOCOLATE" && (
            <>
              <label htmlFor="editSaborPirulito">Sabor do Pirulito: </label>
              <select
                id="editSaborPirulito"
                value={produtoSelecionado.saborPirulito ?? "CHOCOLATE"}
                onChange={(e) => atualizarCampo("saborPirulito", e.target.value)}
              >
                <option value="CHOCOLATE">Chocolate</option>
                <option value="CHOCOLATE_BRANCO">Chocolate Branco</option>
              </select>
              <br />

              <label htmlFor="editPrecoUnidadePirulito">Preço por Unidade (R$): </label>
              <input
                id="editPrecoUnidadePirulito"
                type="number"
                step="0.01"
                min="0"
                value={produtoSelecionado.precoUnidade ?? ""}
                onChange={(e) => atualizarCampo("precoUnidade", parseFloat(e.target.value))}
                required
              />
              <br />
            </>
          )}

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => setProdutoSelecionado(null)}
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