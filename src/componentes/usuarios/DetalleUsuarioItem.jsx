export const DetalleUsuarioItem = ({ etiqueta, valor }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
        {etiqueta}
      </p>

      <p className="mt-2 break-all text-base font-bold text-slate-900">
        {valor || "Sin datos"}
      </p>
    </div>
  );
};