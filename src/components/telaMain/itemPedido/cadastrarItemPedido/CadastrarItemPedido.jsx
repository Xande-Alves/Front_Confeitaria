import { useState, useEffect } from "react";

export default function CadastrarItemPedido() {
  const [idPedido, setIdPedido] = useState("");
  const [idProduto, setIdProduto] = useState("");
  const [quantidade, setQuantidade] = useState("1");
  const [valorParcial, setValorParcial] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [mensagem, setMensagem] = useState("");

  // Busca produtos para sugerir o preço unitário/final automaticamente
  useEffect(() => {
    fetch("http://localhost:8080/api/produtos")
      .then((res) => (res.ok ? res.json() : []))
      .then((lista) => setProdutos(lista))
      .catch(() => {});
  }, []);

  const recalcularValorParcial = (novoIdProduto, novaQtd) => {
    const prod = produtos.find((p) => p.idProduto === parseInt(novoIdProduto, 10));
    const qtdNum = parseInt(novaQtd, 10);
    if (prod && !isNaN(qtdNum) && qtdNum > 0) {
      const precoBase = prod.precoUnidade ?? prod.precoFinal ?? 0;
      setValorParcial((precoBase * qtdNum).toFixed(2));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    const novoItem = {
      idPedido: parseInt(idPedido, 10),
      idProduto: parseInt(idProduto, 10),
      quantidade: parseInt(quantidade, 10),
      valorParcial: parseFloat(valorParcial),
      observacoes,
    };

    try {
      const response = await fetch("http://localhost:8080/api/itens-pedido", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoItem),
      });

      if (response.ok) {
        setMensagem("Item adicionado ao pedido com sucesso!");
        setIdProduto("");
        setQuantidade("1");
        setValorParcial("");
        setObservacoes("");
      } else {
        setMensagem("Erro ao cadastrar item do pedido. Verifique se o ID do Pedido e do Produto existem.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>CADASTRAR ITEM DO PEDIDO</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="idPedido">ID do Pedido: </label>
        <input
          id="idPedido"
          type="number"
          min="1"
          value={idPedido}
          onChange={(e) => setIdPedido(e.target.value)}
          required
        />
        <br />

        <label htmlFor="idProduto">Produto: </label>
        {produtos.length > 0 ? (
          <select
            id="idProduto"
            value={idProduto}
            onChange={(e) => {
              setIdProduto(e.target.value);
              recalcularValorParcial(e.target.value, quantidade);
            }}
            required
          >
            <option value="">Selecione um produto...</option>
            {produtos.map((p) => (
              <option key={p.idProduto} value={p.idProduto}>
                #{p.idProduto} - {p.nome} (R$ {p.precoUnidade ?? p.precoFinal})
              </option>
            ))}
          </select>
        ) : (
          <input
            id="idProduto"
            type="number"
            min="1"
            value={idProduto}
            onChange={(e) => setIdProduto(e.target.value)}
            placeholder="ID do Produto"
            required
          />
        )}
        <br />

        <label htmlFor="quantidade">Quantidade: </label>
        <input
          id="quantidade"
          type="number"
          min="1"
          value={quantidade}
          onChange={(e) => {
            setQuantidade(e.target.value);
            recalcularValorParcial(idProduto, e.target.value);
          }}
          required
        />
        <br />

        <label htmlFor="valorParcial">Valor Parcial (R$): </label>
        <input
          id="valorParcial"
          type="number"
          step="0.01"
          min="0"
          value={valorParcial}
          onChange={(e) => setValorParcial(e.target.value)}
          required
        />
        <br />

        <label htmlFor="observacoes">Observações: </label>
        <input
          id="observacoes"
          type="text"
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
          placeholder="Opcional"
        />
        <br />

        <button type="submit" style={{ marginTop: "12px" }}>
          Cadastrar item
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}