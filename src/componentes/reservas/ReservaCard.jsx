import { Link } from "react-router-dom";
import { useAuth } from "../../contextos/AuthContext";
import { formatearFecha } from "../../utilidades/fechas";
import { Boton } from "../ui/Boton";

export const ReservaCard = ({ reserva, onEliminar }) => {
  const { autenticado } = useAuth();

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
            Reserva
          </p>

          <h2 className="mt-2 text-xl font-black text-slate-950">
            {reserva.lugar}
          </h2>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Activa
        </span>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Solicitante
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-800">
            {reserva.nombre}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Inicio
            </p>

            <p className="mt-1 text-sm font-bold text-slate-800">
              {formatearFecha(reserva.fechaInicio)}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Fin
            </p>

            <p className="mt-1 text-sm font-bold text-slate-800">
              {formatearFecha(reserva.fechaFin)}
            </p>
          </div>
        </div>
      </div>

      <div
        className={`mt-6 grid gap-3 ${
          autenticado ? "sm:grid-cols-3" : "sm:grid-cols-1"
        }`}
      >
        <Link
          to={`/reservas/${reserva._id}`}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
        >
          Ver detalle
        </Link>

        {autenticado && (
          <>
            <Link
              to={`/reservas/${reserva._id}/editar`}
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
            >
              Editar
            </Link>

            <Boton
              variante="peligro"
              className="w-full"
              onClick={() => onEliminar(reserva._id)}
            >
              Eliminar
            </Boton>
          </>
        )}
      </div>
    </article>
  );
};