import { Navigate } from "react-router-dom";
import { useAuth } from "./ContextoAutenticacao";

export default function RotaPrivada({ children }) {
    const { logado } = useAuth();

    return logado ? children : <Navigate to="/login" replace />;
}