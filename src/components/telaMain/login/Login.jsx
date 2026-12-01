import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contextos/autenticacao/ContextoAutenticacao";

export default function Login() {

    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");
    const { entrar } = useAuth();
    const navigate = useNavigate();

    const efetuarLogin = (e) => {
        e.preventDefault();

        if (login === "adm" && senha === "123") {
            entrar();
            navigate("/inicio"); // Redireciona após logar
        } else {
            window.alert("Acesso negado!");
        }
    };

    return(
        <div>
            <h1>LOGIN</h1>
            <form onSubmit={efetuarLogin}>
                <label htmlFor="">Login: </label>
                <input type="text" id="login" value={login} onChange={(e) => setLogin(e.target.value)} />
                <br /> <br />
                <label htmlFor="">Senha: </label>
                <input type="password" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)}/>
                <br /> <br />
                <button type="submit">Entrar</button>
            </form>
            <br />
        </div>
    );
}