export const Boton = ({
    children,
    type = "button",
    variante = "primario",
    className = "",
    ...props
}) => {
    const estilosBase =
        "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

    const variantes = {
        primario:
            "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-300",
        secundario:
            "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-200",
        peligro:
            "bg-red-600 text-white hover:bg-red-500 focus:ring-red-200",
    };

    return (
        <button
            type={type}
            className={`${estilosBase} ${variantes[variante]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};