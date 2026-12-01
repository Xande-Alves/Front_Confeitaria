import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    // Lê o valor salvo ao iniciar para manter o login mesmo se atualizar a página
    const [logado, setLogado] = useState(() => {
        return sessionStorage.getItem("logado") === "true";
    });

    const entrar = () => {
        setLogado(true);
        sessionStorage.setItem("logado", "true");
    };

    const sair = () => {
        setLogado(false);
        sessionStorage.removeItem("logado");
    };

    return (
        <AuthContext.Provider value={{ logado, entrar, sair }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}