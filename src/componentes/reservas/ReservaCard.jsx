import { formatearFecha } from "../../utilidades/fechas";
import { Boton } from "../ui/Boton";

export const ReservaCard = ({ reserva, onEliminar }) => {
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

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Boton variante="secundario" className="w-full sm:w-auto">
          Ver detalle
        </Boton>

        <Boton
          variante="peligro"
          className="w-full sm:w-auto"
          onClick={() => onEliminar(reserva._id)}
        >
          Eliminar
        </Boton>
      </div>
    </article>
  );
};