import s from "./SubMenuLateral.module.css";
import { useNavigate } from "react-router-dom";

export default function SubMenuLateral({tipo}) {

  const navigate = useNavigate();

  if (tipo === "nenhum") return null;

  return (
    <div className={s.subMenu}>
      <h1>SUBMENU</h1>
      {tipo === "cliente" && (
        <div className={s.menu}>
          <button onClick={() => navigate("/cadastrarCliente")}>Cadastrar cliente</button>
          <button onClick={() => navigate("/consultarCliente")}>Consultar cliente</button>
          <button onClick={() => navigate("/atualizarCliente")}>Atualizar cliente</button>
          <button onClick={() => navigate("/deletarCliente")}>Deletar cliente</button>
        </div>
      )}

      {tipo === "funcionario" && (
        <div className={s.menu}>
          <button onClick={() => navigate("/cadastrarFuncionario")}>Cadastrar funcionario</button>
          <button onClick={() => navigate("/consultarFuncionario")}>Consultar funcionario</button>
          <button onClick={() => navigate("/atualizarFuncionario")}>Atualizar funcionario</button>
          <button onClick={() => navigate("/deletarFuncionario")}>Deletar funcionario</button>
        </div>
      )}

      {tipo === "produto" && (
        <div className={s.menu}>
          <button onClick={() => navigate("/cadastrarProduto")}>Cadastrar produto</button>
          <button onClick={() => navigate("/consultarProduto")}>Consultar produto</button>
          <button onClick={() => navigate("/atualizarProduto")}>Atualizar produto</button>
          <button onClick={() => navigate("/deletarProduto")}>Deletar produto</button>
        </div>
      )}

      {tipo === "pedido" && (
        <div className={s.menu}>
          <button href="#cadastrar-pedido">Cadastrar pedido</button>
          <button href="#consultar-pedido">Consultar pedido</button>
          <button href="#atualizar-pedido">Atualizar pedido</button>
          <button href="#deletar-pedido">Deletar pedido</button>
        </div>
      )}

      {tipo === "itemPedido" && (
        <div className={s.menu}>
          <button href="#cadastrar-itemPedido">Cadastrar Item pedido</button>
          <button href="#consultar-itemPedido">Consultar Item pedido</button>
          <button href="#atualizar-itemPedido">Atualizar Item pedido</button>
          <button href="#deletar-itemPedido">Deletar Item pedido</button>
        </div>
      )}

      {tipo === "pagamento" && (
        <div className={s.menu}>
          <button href="#cadastrar-pagamento">Cadastrar pagamento</button>
          <button href="#consultar-pagamento">Consultar pagamento</button>
          <button href="#atualizar-pagamento">Atualizar pagamento</button>
          <button href="#deletar-pagamento">Deletar pagamento</button>
        </div>
      )}
      
    </div>
  );
}
