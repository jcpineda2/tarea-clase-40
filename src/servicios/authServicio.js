import { api } from "./api";

export const loginUsuario = async (credenciales) => {
  const respuesta = await api.post("/usuarios/login", credenciales);

  return respuesta.data;
};