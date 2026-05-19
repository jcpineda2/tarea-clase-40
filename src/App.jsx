import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RutaProtegida } from "./componentes/rutas/RutaProtegida";
import { CrearReserva } from "./paginas/CrearReserva";
import { DetalleReserva } from "./paginas/DetalleReserva";
import { EditarReserva } from "./paginas/EditarReserva";
import { Inicio } from "./paginas/Inicio";
import { Login } from "./paginas/Login";
import { Reservas } from "./paginas/Reservas";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/reservas/:id" element={<DetalleReserva />} />

        <Route
          path="/reservas/nueva"
          element={
            <RutaProtegida>
              <CrearReserva />
            </RutaProtegida>
          }
        />

        <Route
          path="/reservas/:id/editar"
          element={
            <RutaProtegida>
              <EditarReserva />
            </RutaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}