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
  }).format(fechaNormalizada);
};