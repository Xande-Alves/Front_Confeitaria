import { useState } from "react";

export default function AtualizarItemPedido() {
  const [idPedidoBusca, setIdPedidoBusca] = useState("");
  const [itens, setItens] = useState([]);
  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensagem("");
    setItemSelecionado(null);

    try {
      const url = idPedidoBusca
        ? `http://localhost:8080/api/itens-pedido?idPedido=${encodeURIComponent(idPedidoBusca)}`
        : "http://localhost:8080/api/itens-pedido";
      const response = await fetch(url);

      if (response.ok) {
        const lista = await response.json();
        setItens(lista);
        if (lista.length === 0) {
          setMensagem("Nenhum item encontrado.");
        }
      } else {
        setMensagem("Erro ao buscar itens.");
      }
    } catch (error) {
      console.error("Erro na busca:", error);
      setMensagem("Falha de conexão com o servidor.");
    }
  };

  const handleSelecionarLinha = (item) => {
    setItemSelecionado({ ...item });
    setMensagem("");
  };

  const handleAtualizar = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/itens-pedido", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idItem: itemSelecionado.idItem,
          idPedido: parseInt(itemSelecionado.idPedido, 10),
          idProduto: parseInt(itemSelecionado.idProduto, 10),
          quantidade: parseInt(itemSelecionado.quantidade, 10),
          valorParcial: parseFloat(itemSelecionado.valorParcial),
          observacoes: itemSelecionado.observacoes,
        }),
      });

      if (response.ok) {
        setMensagem("Item atualizado com sucesso!");
        setItens((prev) =>
          prev.map((i) => (i.idItem === itemSelecionado.idItem ? itemSelecionado : i))
        );
        setItemSelecionado(null);
      } else {
        setMensagem("Não foi possível atualizar o item.");
      }
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>ATUALIZAR ITEM DO PEDIDO</h1>

      <form onSubmit={handleBuscar}>
        <label htmlFor="buscaIdPedido">Buscar por ID do Pedido (vazio = todos): </label>
        <input
          id="buscaIdPedido"
          type="number"
          min="1"
          value={idPedidoBusca}
          onChange={(e) => setIdPedidoBusca(e.target.value)}
          placeholder="Ex: 1"
        />
        <button type="submit">Buscar</button>
      </form>

      {itens.length > 0 && (
        <table border="1" style={{ marginTop: "16px", borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID Item</th>
              <th>ID Pedido</th>
              <th>ID Produto</th>
              <th>Quantidade</th>
              <th>Valor Parcial</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            {itens.map((item, index) => (
              <tr
                key={item.idItem ?? index}
                onClick={() => handleSelecionarLinha(item)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    itemSelecionado?.idItem === item.idItem ? "#e0f2fe" : "transparent",
                }}
              >
                <td>{item.idItem}</td>
                <td>{item.idPedido}</td>
                <td>{item.idProduto}</td>
                <td>{item.quantidade}</td>
                <td>R$ {item.valorParcial}</td>
                <td>{item.observacoes || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {itemSelecionado && (
        <form onSubmit={handleAtualizar} style={{ marginTop: "24px" }}>
          <h2>Editando Item #{itemSelecionado.idItem}</h2>

          <label htmlFor="editIdPedido">ID do Pedido: </label>
          <input
            id="editIdPedido"
            type="number"
            min="1"
            value={itemSelecionado.idPedido}
            onChange={(e) =>
              setItemSelecionado({ ...itemSelecionado, idPedido: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editIdProduto">ID do Produto: </label>
          <input
            id="editIdProduto"
            type="number"
            min="1"
            value={itemSelecionado.idProduto}
            onChange={(e) =>
              setItemSelecionado({ ...itemSelecionado, idProduto: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editQuantidade">Quantidade: </label>
          <input
            id="editQuantidade"
            type="number"
            min="1"
            value={itemSelecionado.quantidade}
            onChange={(e) =>
              setItemSelecionado({ ...itemSelecionado, quantidade: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editValorParcial">Valor Parcial (R$): </label>
          <input
            id="editValorParcial"
            type="number"
            step="0.01"
            min="0"
            value={itemSelecionado.valorParcial}
            onChange={(e) =>
              setItemSelecionado({ ...itemSelecionado, valorParcial: e.target.value })
            }
            required
          />
          <br />

          <label htmlFor="editObservacoes">Observações: </label>
          <input
            id="editObservacoes"
            type="text"
            value={itemSelecionado.observacoes ?? ""}
            onChange={(e) =>
              setItemSelecionado({ ...itemSelecionado, observacoes: e.target.value })
            }
          />
          <br />

          <button type="submit" style={{ marginTop: "12px" }}>
            Salvar alterações
          </button>
          <button
            type="button"
            onClick={() => setItemSelecionado(null)}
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