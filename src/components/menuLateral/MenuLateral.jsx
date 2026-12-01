import s from "./MenuLateral.module.css";

export default function({aoSelecionarMenu}) {

    const handleClick = (categoria) => {
        aoSelecionarMenu(categoria);
    };

    return (
        <div className={s.menuLateral}>
            <h1>MENU LATERAL</h1>
            <div className={s.menu}>
                <button onClick={() => handleClick("cliente")}>Clientes</button>
                <button onClick={() => handleClick("funcionario")}>Funcionários</button>
                <button onClick={() => handleClick("produto")}>Produtos</button>
                <button onClick={() => handleClick("pedido")}>Pedidos</button>
                <button onClick={() => handleClick("itemPedido")}>Item pedidos</button>
                <button onClick={() => handleClick("pagamento")}>Pagamentos</button>
            </div>
        </div>
    );
}