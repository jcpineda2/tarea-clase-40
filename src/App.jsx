import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Inicio } from "./paginas/Inicio";
import { Login } from "./paginas/Login";
import { Reservas } from "./paginas/Reservas";
import { CrearReserva } from "./paginas/CrearReserva";
import { EditarReserva } from "./paginas/EditarReserva";
import { DetalleReserva } from "./paginas/DetalleReserva";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/reservas/nueva" element={<CrearReserva />} />
        <Route path="/reservas/:id" element={<DetalleReserva />} />
        <Route path="/reservas/:id/editar" element={<EditarReserva />} />
      </Routes>
    </BrowserRouter>
  );
}