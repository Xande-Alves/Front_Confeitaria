import { createContext, useContext, useState } from "react";

const ContextoAutenticacao = createContext();

export function AuthProvider({ children }) {
  const [funcionario, setFuncionario] = useState(() => {
    const salvo = sessionStorage.getItem("funcionarioLogado");
    return salvo ? JSON.parse(salvo) : null;
  });

  const entrar = (dadosFuncionario) => {
    setFuncionario(dadosFuncionario);
    sessionStorage.setItem("funcionarioLogado", JSON.stringify(dadosFuncionario));
  };

  const sair = () => {
    setFuncionario(null);
    sessionStorage.removeItem("funcionarioLogado");
  };

  const logado = Boolean(funcionario);

  return (
    <ContextoAutenticacao.Provider value={{ logado, funcionario, entrar, sair }}>
      {children}
    </ContextoAutenticacao.Provider>
  );
}

export function useAuth() {
  return useContext(ContextoAutenticacao);
}