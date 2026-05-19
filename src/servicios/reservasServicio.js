import { api } from "./api";

export const listarReservas = async () => {
  const respuesta = await api.get("/reservas");

  return respuesta.data;
};

export const obtenerDetalleReserva = async (id) => {
  const respuesta = await api.get(`/reservas/${id}`);

  return respuesta.data;
};

export const crearReserva = async (datos) => {
  const respuesta = await api.post("/reservas", datos);

  return respuesta.data;
};

export const eliminarReserva = async (id) => {
  const respuesta = await api.delete(`/reservas/${id}`);

  return respuesta.data;
};