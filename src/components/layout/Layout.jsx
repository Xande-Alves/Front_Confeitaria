import { useState } from "react";
import { Outlet } from "react-router-dom";
import MenuLateral from "../menuLateral/MenuLateral";
import SubMenuLateral from "../subMenuLateral/SubMenuLateral";
import s from "./Layout.module.css";

export default function Layout() {
  const [tipo, setTipo] = useState("nenhum");

  return (
    <div className={s.container}>
      <aside className={s.barraLateral}>
        <MenuLateral aoSelecionarMenu={setTipo} />
        <SubMenuLateral tipo={tipo} />
      </aside>

      <main className={s.conteudoPrincipal}>
        <Outlet />
      </main>
    </div>
  );
}