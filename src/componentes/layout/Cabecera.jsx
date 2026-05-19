import { Link, NavLink } from "react-router-dom";
import { Boton } from "../ui/Boton";

export const Cabecera = () => {
    const token = localStorage.getItem("token");

    const cerrarSesion = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <Link to="/" className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                        Sistema
                    </span>
                    <span className="text-xl font-black text-slate-950">
                        Reservas
                    </span>
                </Link>

                <nav className="flex items-center gap-2">
                    <NavLink
                        to="/reservas"
                        className={({ isActive }) =>
                            `rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive
                                ? "bg-slate-900 text-white"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                            }`
                        }
                    >
                        Reservas
                    </NavLink>
                    <NavLink
                        to="/reservas/nueva"
                        className={({ isActive }) =>
                            `rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive
                                ? "bg-slate-900 text-white"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                            }`
                        }
                    >
                        Nueva reserva
                    </NavLink>
                    {token ? (
                        <Boton variante="secundario" onClick={cerrarSesion}>
                            Salir
                        </Boton>
                    ) : (
                        <Link
                            to="/login"
                            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                            Iniciar sesión
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};