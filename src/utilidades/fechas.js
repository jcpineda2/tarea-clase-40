export const formatearFecha = (fecha) => {
  if (!fecha) {
    return "Sin fecha";
  }

  const fechaNormalizada = new Date(fecha);

  if (Number.isNaN(fechaNormalizada.getTime())) {
    return "Fecha inválida";
  }

  return new Intl.DateTimeFormat("es-PY", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(fechaNormalizada);
};

export const formatearFechaCorta = (fecha) => {
  if (!fecha) {
    return "Sin fecha";
  }

  const fechaNormalizada = new Date(fecha);

  if (Number.isNaN(fechaNormalizada.getTime())) {
    return "Fecha inválida";
  }

  return new Intl.DateTimeFormat("es-PY", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(fechaNormalizada);
};

export const formatearFechaParaInput = (fecha) => {
  if (!fecha) {
    return "";
  }

  const fechaNormalizada = new Date(fecha);

  if (Number.isNaN(fechaNormalizada.getTime())) {
    return "";
  }

  return fechaNormalizada.toISOString().split("T")[0];
};