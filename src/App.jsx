import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contextos/autenticacao/ContextoAutenticacao";
import RotaPrivada from "./contextos/autenticacao/RotaPrivadaAutenticacao";
import Login from "./components/telaMain/login/Login";
import CadastrarCliente from "./components/telaMain/cliente/cadastrarCliente/CadastrarCliente";
import Inicio from "./components/telaMain/inicio/Inicio";
import Layout from "./components/layout/Layout";
import AtualizarCliente from "./components/telaMain/cliente/atualizarCliente/AtualizarCliente";
import ConsultarClientes from "./components/telaMain/cliente/consultarCliente/ConsultarCliente";
import DeletarCliente from "./components/telaMain/cliente/deletarCliente/DeletarCliente";
import CadastrarFuncionario from "./components/telaMain/funcionario/cadastrarFuncionario/CadastrarFuncionario";
import AtualizarFuncionario from "./components/telaMain/funcionario/atualizarFuncionario/AtualizarFuncionario";
import ConsultarFuncionarios from "./components/telaMain/funcionario/consultarFuncionario/ConsultarFuncionario";
import DeletarFuncionario from "./components/telaMain/funcionario/deletarFuncionario/DeletarFuncionario";
import CadastrarProduto from "./components/telaMain/produto/cadastrarProduto/CadastrarProduto";
import ConsultarProdutos from "./components/telaMain/produto/consultarProduto/ConsultarProduto";
import AtualizarProduto from "./components/telaMain/produto/atualizarProduto/AtualizarProduto";
import DeletarProduto from "./components/telaMain/produto/deletarProduto/DeletarProduto";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          {/* Rota pública */}
          <Route path="/login" element={<Login />} />

          {/* Rotas protegidas com MenuLateral e SubMenuLateral */}
          <Route
            element={
              <RotaPrivada>
                <Layout />
              </RotaPrivada>
            }
          >
            <Route path="/" element={<Inicio />} />
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/cadastrarCliente" element={<CadastrarCliente />} />
            <Route path="/atualizarCliente" element={<AtualizarCliente />} />
            <Route path="/consultarCliente" element={<ConsultarClientes />} />
            <Route path="/deletarCliente" element={<DeletarCliente />} />
            <Route path="/cadastrarFuncionario" element={<CadastrarFuncionario />} />
            <Route path="/atualizarFuncionario" element={<AtualizarFuncionario />} />
            <Route path="/consultarFuncionario" element={<ConsultarFuncionarios />} />
            <Route path="/deletarFuncionario" element={<DeletarFuncionario />} />
            <Route path="/cadastrarProduto" element={<CadastrarProduto />} />
            <Route path="/atualizarProduto" element={<AtualizarProduto />} />
            <Route path="/consultarProduto" element={<ConsultarProdutos />} />
            <Route path="/deletarProduto" element={<DeletarProduto />} />
          </Route>

          {/* Qualquer rota desconhecida volta para o login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}