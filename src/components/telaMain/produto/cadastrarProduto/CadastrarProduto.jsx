import { useState } from "react";

export default function CadastrarProduto() {
  const [tipoProduto, setTipoProduto] = useState("GENERICO");

  // Atributos comuns (Produto)
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [precoFinal, setPrecoFinal] = useState("");

  // Atributo compartilhado entre BemCasado, BoloBombom, BomBom, Brigadeiro e PirulitoChocolate
  const [precoUnidade, setPrecoUnidade] = useState("");

  // Atributos específicos de Bolo
  const [diametro, setDiametro] = useState("");
  const [peso, setPeso] = useState("");
  const [tipoMassa, setTipoMassa] = useState("BRANCA");
  const [tipoCobertura, setTipoCobertura] = useState("CHANTININHO");
  const [andares, setAndares] = useState("1");
  const [precoDiametro, setPrecoDiametro] = useState("");
  const [tipoRecheio, setTipoRecheio] = useState("CHOCOLATE");

  // Atributos específicos de BomBom e PirulitoChocolate
  const [saborBombom, setSaborBombom] = useState("CHOCOLATE");
  const [saborPirulito, setSaborPirulito] = useState("CHOCOLATE");

  // Atributos específicos de Brigadeiro
  const [personalizado, setPersonalizado] = useState(false);
  const [tema, setTema] = useState("");
  const [saborBrigadeiro, setSaborBrigadeiro] = useState("TRADICIONAL");

  const [mensagem, setMensagem] = useState("");

  const limparCampos = () => {
    setNome("");
    setDescricao("");
    setPrecoFinal("");
    setPrecoUnidade("");
    setDiametro("");
    setPeso("");
    setAndares("1");
    setPrecoDiametro("");
    setPersonalizado(false);
    setTema("");
    setSaborBrigadeiro("TRADICIONAL");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    // Payload base (usado diretamente quando tipoProduto === "GENERICO")
    let payload = {
      tipoProduto,
      nome,
      descricao,
      precoFinal: parseFloat(precoFinal),
    };

    switch (tipoProduto) {
      case "BEM_CASADO":
        payload = {
          ...payload,
          precoUnidade: parseFloat(precoUnidade),
        };
        break;

      case "BOLO":
        payload = {
          ...payload,
          diametro: parseFloat(diametro),
          peso: parseFloat(peso),
          tipoMassa,
          tipoCobertura,
          andares: parseInt(andares, 10),
          precoDiametro: parseFloat(precoDiametro),
          tipoRecheio,
        };
        break;

      case "BOLO_BOMBOM":
        payload = {
          ...payload,
          tipoMassa,
          tipoRecheio,
          precoUnidade: parseFloat(precoUnidade),
        };
        break;

      case "BOMBOM":
        payload = {
          ...payload,
          saborBombom,
          tipoRecheio,
          precoUnidade: parseFloat(precoUnidade),
        };
        break;

      case "BRIGADEIRO":
        payload = {
          ...payload,
          personalizado,
          tema: personalizado ? tema : "",
          saborBrigadeiro,
          precoUnidade: parseFloat(precoUnidade),
        };
        break;

      case "PIRULITO_CHOCOLATE":
        payload = {
          ...payload,
          saborPirulito,
          precoUnidade: parseFloat(precoUnidade),
        };
        break;

      case "GENERICO":
      default:
        break;
    }

    try {
      const response = await fetch("http://localhost:8080/api/produtos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setMensagem("Produto cadastrado com sucesso!");
        limparCampos();
      } else {
        setMensagem("Erro ao cadastrar produto.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMensagem("Falha ao conectar com a API.");
    }
  };

  return (
    <div>
      <h1>CADASTRAR PRODUTO</h1>

      <form onSubmit={handleSubmit}>
        {/* Seletor do Tipo de Produto */}
        <label htmlFor="tipoProduto">Tipo de Produto: </label>
        <select
          id="tipoProduto"
          value={tipoProduto}
          onChange={(e) => {
            setTipoProduto(e.target.value);
            setMensagem("");
          }}
        >
          <option value="GENERICO">Produto Genérico</option>
          <option value="BEM_CASADO">Bem-Casado</option>
          <option value="BOLO">Bolo</option>
          <option value="BOLO_BOMBOM">Bolo Bombom</option>
          <option value="BOMBOM">Bombom</option>
          <option value="BRIGADEIRO">Brigadeiro</option>
          <option value="PIRULITO_CHOCOLATE">Pirulito de Chocolate</option>
        </select>
        <br />

        {/* Campos Comuns da Superclasse Produto */}
        <label htmlFor="nome">Nome: </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <br />

        <label htmlFor="descricao">Descrição: </label>
        <input
          id="descricao"
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />
        <br />

        <label htmlFor="precoFinal">Preço Final (R$): </label>
        <input
          id="precoFinal"
          type="number"
          step="0.01"
          min="0"
          value={precoFinal}
          onChange={(e) => setPrecoFinal(e.target.value)}
          required
        />
        <br />

        {/* === CAMPOS ESPECÍFICOS: BEM_CASADO === */}
        {tipoProduto === "BEM_CASADO" && (
          <>
            <label htmlFor="precoUnidade">Preço por Unidade (R$): </label>
            <input
              id="precoUnidade"
              type="number"
              step="0.01"
              min="0"
              value={precoUnidade}
              onChange={(e) => setPrecoUnidade(e.target.value)}
              required
            />
            <br />
          </>
        )}

        {/* === CAMPOS ESPECÍFICOS: BOLO === */}
        {tipoProduto === "BOLO" && (
          <>
            <label htmlFor="diametro">Diâmetro (cm): </label>
            <input
              id="diametro"
              type="number"
              step="0.1"
              min="0"
              value={diametro}
              onChange={(e) => setDiametro(e.target.value)}
              required
            />
            <br />

            <label htmlFor="peso">Peso (kg): </label>
            <input
              id="peso"
              type="number"
              step="0.01"
              min="0"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              required
            />
            <br />

            <label htmlFor="tipoMassa">Tipo de Massa: </label>
            <select
              id="tipoMassa"
              value={tipoMassa}
              onChange={(e) => setTipoMassa(e.target.value)}
            >
              <option value="BRANCA">Branca</option>
              <option value="CHOCOLATE">Chocolate</option>
            </select>
            <br />

            <label htmlFor="tipoCobertura">Tipo de Cobertura: </label>
            <select
              id="tipoCobertura"
              value={tipoCobertura}
              onChange={(e) => setTipoCobertura(e.target.value)}
            >
              <option value="CHANTININHO">Chantininho</option>
              <option value="GANACHE">Ganache</option>
            </select>
            <br />

            <label htmlFor="andares">Andares: </label>
            <input
              id="andares"
              type="number"
              min="1"
              value={andares}
              onChange={(e) => setAndares(e.target.value)}
              required
            />
            <br />

            <label htmlFor="precoDiametro">Preço por Diâmetro (R$): </label>
            <input
              id="precoDiametro"
              type="number"
              step="0.01"
              min="0"
              value={precoDiametro}
              onChange={(e) => setPrecoDiametro(e.target.value)}
              required
            />
            <br />

            <label htmlFor="tipoRecheio">Tipo de Recheio: </label>
            <select
              id="tipoRecheio"
              value={tipoRecheio}
              onChange={(e) => setTipoRecheio(e.target.value)}
            >
              <option value="CHOCOLATE">Chocolate</option>
              <option value="MORANGO">Morango</option>
              <option value="DOCE_DE_LEITE">Doce de Leite</option>
            </select>
            <br />
          </>
        )}

        {/* === CAMPOS ESPECÍFICOS: BOLO_BOMBOM === */}
        {tipoProduto === "BOLO_BOMBOM" && (
          <>
            <label htmlFor="tipoMassaBB">Tipo de Massa: </label>
            <select
              id="tipoMassaBB"
              value={tipoMassa}
              onChange={(e) => setTipoMassa(e.target.value)}
            >
              <option value="BRANCA">Branca</option>
              <option value="CHOCOLATE">Chocolate</option>
            </select>
            <br />

            <label htmlFor="tipoRecheioBB">Tipo de Recheio: </label>
            <select
              id="tipoRecheioBB"
              value={tipoRecheio}
              onChange={(e) => setTipoRecheio(e.target.value)}
            >
              <option value="CHOCOLATE">Chocolate</option>
              <option value="MORANGO">Morango</option>
              <option value="DOCE_DE_LEITE">Doce de Leite</option>
            </select>
            <br />

            <label htmlFor="precoUnidadeBB">Preço por Unidade (R$): </label>
            <input
              id="precoUnidadeBB"
              type="number"
              step="0.01"
              min="0"
              value={precoUnidade}
              onChange={(e) => setPrecoUnidade(e.target.value)}
              required
            />
            <br />
          </>
        )}

        {/* === CAMPOS ESPECÍFICOS: BOMBOM === */}
        {tipoProduto === "BOMBOM" && (
          <>
            <label htmlFor="saborBombom">Sabor do Bombom: </label>
            <select
              id="saborBombom"
              value={saborBombom}
              onChange={(e) => setSaborBombom(e.target.value)}
            >
              <option value="CHOCOLATE">Chocolate</option>
              <option value="CHOCOLATE_BRANCO">Chocolate Branco</option>
            </select>
            <br />

            <label htmlFor="tipoRecheioBombom">Tipo de Recheio: </label>
            <select
              id="tipoRecheioBombom"
              value={tipoRecheio}
              onChange={(e) => setTipoRecheio(e.target.value)}
            >
              <option value="CHOCOLATE">Chocolate</option>
              <option value="MORANGO">Morango</option>
              <option value="DOCE_DE_LEITE">Doce de Leite</option>
            </select>
            <br />

            <label htmlFor="precoUnidadeBombom">Preço por Unidade (R$): </label>
            <input
              id="precoUnidadeBombom"
              type="number"
              step="0.01"
              min="0"
              value={precoUnidade}
              onChange={(e) => setPrecoUnidade(e.target.value)}
              required
            />
            <br />
          </>
        )}

        {/* === CAMPOS ESPECÍFICOS: BRIGADEIRO === */}
        {tipoProduto === "BRIGADEIRO" && (
          <>
            <label htmlFor="personalizado">
              <input
                id="personalizado"
                type="checkbox"
                checked={personalizado}
                onChange={(e) => {
                  const marcado = e.target.checked;
                  setPersonalizado(marcado);
                  if (marcado) {
                    setSaborBrigadeiro("LEITE_NINHO");
                  } else {
                    setTema("");
                  }
                }}
              />
              Personalizado
            </label>
            <br />

            <label htmlFor="saborBrigadeiro">Sabor do Brigadeiro: </label>
            <select
              id="saborBrigadeiro"
              value={personalizado ? "LEITE_NINHO" : saborBrigadeiro}
              disabled={personalizado}
              onChange={(e) => setSaborBrigadeiro(e.target.value)}
            >
              <option value="TRADICIONAL">Tradicional</option>
              <option value="COCO">Coco</option>
              <option value="AMENDOIM">Amendoim</option>
              <option value="CASADINHO">Casadinho</option>
              <option value="LEITE_NINHO">Leite Ninho</option>
            </select>
            <br />

            {personalizado && (
              <>
                <label htmlFor="tema">Tema: </label>
                <input
                  id="tema"
                  type="text"
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  required
                />
                <br />
              </>
            )}

            <label htmlFor="precoUnidadeBrigadeiro">
              Preço por Unidade (R$):{" "}
            </label>
            <input
              id="precoUnidadeBrigadeiro"
              type="number"
              step="0.01"
              min="0"
              value={precoUnidade}
              onChange={(e) => setPrecoUnidade(e.target.value)}
              required
            />
            <br />
          </>
        )}

        {/* === CAMPOS ESPECÍFICOS: PIRULITO_CHOCOLATE === */}
        {tipoProduto === "PIRULITO_CHOCOLATE" && (
          <>
            <label htmlFor="saborPirulito">Sabor do Pirulito: </label>
            <select
              id="saborPirulito"
              value={saborPirulito}
              onChange={(e) => setSaborPirulito(e.target.value)}
            >
              <option value="CHOCOLATE">Chocolate</option>
              <option value="CHOCOLATE_BRANCO">Chocolate Branco</option>
            </select>
            <br />

            <label htmlFor="precoUnidadePirulito">
              Preço por Unidade (R$):{" "}
            </label>
            <input
              id="precoUnidadePirulito"
              type="number"
              step="0.01"
              min="0"
              value={precoUnidade}
              onChange={(e) => setPrecoUnidade(e.target.value)}
              required
            />
            <br />
          </>
        )}

        <button type="submit" style={{ marginTop: "12px" }}>
          Cadastrar produto
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>
    </div>
  );
}
