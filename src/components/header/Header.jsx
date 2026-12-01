import s from "./Header.module.css";

export default function Header() {
    return (
        <header className={s.header}>
            <img className={s.imagem} src="https://roldao.com.br/wp-content/uploads/2020/05/Confeitaria-%E2%80%93-20-equipamentos-utensilios-e-acessorios-que-voce-precisa-ter-em-seu-negocio-1.jpg" alt="" />
            <div>
                <h1>CONFEITARIA DOCE VIDA</h1>
                <h3>Fazendo sua vida mais feliz!</h3>
            </div>
        </header>
    );
}