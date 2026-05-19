import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RutaProtegida } from "./componentes/rutas/RutaProtegida";
import { CrearReserva } from "./paginas/CrearReserva";
import { DetalleReserva } from "./paginas/DetalleReserva";
import { EditarReserva } from "./paginas/EditarReserva";
import { Inicio } from "./paginas/Inicio";
import { Login } from "./paginas/Login";
import { Reservas } from "./paginas/Reservas";
import { Usuarios } from "./paginas/Usuarios";
import { CrearUsuario } from "./paginas/CrearUsuario";
import { EditarUsuario } from "./paginas/EditarUsuario";
import { DetalleUsuario } from "./paginas/DetalleUsuario";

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
        <Route
          path="/usuarios"
          element={
            <RutaProtegida>
              <Usuarios />
            </RutaProtegida>
          }
        />
        <Route
          path="/usuarios/nuevo"
          element={
            <RutaProtegida>
              <CrearUsuario />
            </RutaProtegida>
          }

        />
        <Route
          path="/usuarios/:id/editar"
          element={
            <RutaProtegida>
              <EditarUsuario />
            </RutaProtegida>
          }
        />
        <Route
          path="/usuarios/:id"
          element={
            <RutaProtegida>
              <DetalleUsuario />
            </RutaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}