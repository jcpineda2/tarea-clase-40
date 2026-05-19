import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contextos/AuthContext";

export const RutaProtegida = ({ children }) => {
  const { autenticado } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};