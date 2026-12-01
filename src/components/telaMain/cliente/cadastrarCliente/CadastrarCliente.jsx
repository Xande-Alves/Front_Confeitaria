import MenuLateral from "../../../menuLateral/MenuLateral";
import SubMenuLateral from "../../../subMenuLateral/SubMenuLateral";
import s from "./CadastrarCliente.module.css";
import { useState } from "react";

export default function CadastrarCliente() {

  const [tipoSubmenu, setTipoSubmenu] = useState("nenhum");

  return (
    <div className={s.cadastrarCli}>
      {/* <div>
        <MenuLateral aoSelecionarMenu={setTipoSubmenu} />
        <SubMenuLateral tipo = {tipoSubmenu} />
      </div> */}
      
      <div className={s.formCli}>
        <h1>CADASTRAR CLIENTE</h1>
        <label htmlFor="">Nome: </label>
        <input type="text" /><br />
        <label htmlFor="">Telefone: </label>
        <input type="tel" />
        <button type="submit">Cadastrar cliente</button>
      </div>
    </div>
  );
}
