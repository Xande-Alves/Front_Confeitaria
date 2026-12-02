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
          </Route>

          {/* Qualquer rota desconhecida volta para o login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}