import { useState } from "react";
import s from "./Inicio.module.css";

export default function Inicio() {

  const [tipoSubmenu, setTipoSubmenu] = useState("nenhum");

  return (
    <div className={s.inicio}>
      <div>
        <h4>Bem vinda! Escolha o que deseja fazer no menu lateral.</h4>
      </div>
    </div>
  );
}
