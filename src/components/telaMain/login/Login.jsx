import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contextos/autenticacao/ContextoAutenticacao";

export default function Login() {
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");
    const [carregando, setCarregando] = useState(false);
    const { entrar } = useAuth();
    const navigate = useNavigate();

    const efetuarLogin = async (e) => {
        e.preventDefault();
        setCarregando(true);

        try {
            const response = await fetch("http://localhost:8080/api/funcionarios");

            if (!response.ok) {
                window.alert("Erro ao consultar funcionários na API.");
                return;
            }

            const lista = await response.json();
            const funcionariosValidos = Array.isArray(lista) ? lista.filter(Boolean) : [];

            const funcionarioEncontrado = funcionariosValidos.find(
                (func) => func.login === login && func.senha === senha
            );

            if (funcionarioEncontrado) {
                entrar(funcionarioEncontrado);
                navigate("/inicio");
            } else {
                window.alert("Acesso negado! Login ou senha inválidos.");
            }
        } catch (error) {
            console.error("Erro de conexão no login:", error);
            window.alert("Falha ao conectar com o servidor. Verifique se o ApiServer está rodando.");
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div>
            <h1>LOGIN</h1>
            <form onSubmit={efetuarLogin}>
                <label htmlFor="login">Login: </label>
                <input
                    type="text"
                    id="login"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    required
                />
                <br /> <br />
                <label htmlFor="senha">Senha: </label>
                <input
                    type="password"
                    id="senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />
                <br /> <br />
                <button type="submit" disabled={carregando}>
                    {carregando ? "Entrando..." : "Entrar"}
                </button>
            </form>
            <br />
        </div>
    );
}