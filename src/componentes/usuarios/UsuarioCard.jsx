import { Link } from "react-router-dom";
import { Boton } from "../ui/Boton";

export const UsuarioCard = ({ usuario, onEliminar }) => {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
            Usuario
          </p>

          <h2 className="mt-2 text-xl font-black text-slate-950">
            {usuario.nombre}
          </h2>
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          Activo
        </span>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Correo
        </p>

        <p className="mt-1 break-all text-sm font-semibold text-slate-800">
          {usuario.correo}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Link
          to={`/usuarios/${usuario._id}`}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
        >
          Ver detalle
        </Link>

        <Link
          to={`/usuarios/${usuario._id}/editar`}
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
        >
          Editar
        </Link>

        <Boton
          variante="peligro"
          className="w-full"
          onClick={() => onEliminar(usuario._id)}
        >
          Eliminar
        </Boton>
      </div>
    </article>
  );
};