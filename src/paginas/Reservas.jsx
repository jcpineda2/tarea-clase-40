import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { ReservaCard } from "../componentes/reservas/ReservaCard";
import { Link } from "react-router-dom";
import { useAuth } from "../contextos/AuthContext";
import {
    eliminarReserva,
    listarReservas,
} from "../servicios/reservasServicio";

export const Reservas = () => {
    const [reservas, setReservas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const { autenticado } = useAuth();

    const cargarReservas = async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await listarReservas();

            setReservas(datos);
        } catch (error) {
            console.error("Error al cargar reservas:", error);

            setError(
                error.response?.data?.mensaje ||
                "No se pudieron cargar las reservas. Verifica que el backend esté activo."
            );
        } finally {
            setCargando(false);
        }
    };

    const handleEliminar = async (id) => {
        const confirmacion = await Swal.fire({
            title: "¿Eliminar reserva?",
            text: "Esta acción eliminará la reserva seleccionada.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc2626",
        });

        if (!confirmacion.isConfirmed) {
            return;
        }

        try {
            await eliminarReserva(id);

            setReservas((reservasActuales) =>
                reservasActuales.filter((reserva) => reserva._id !== id)
            );

            Swal.fire({
                title: "Reserva eliminada",
                text: "La reserva fue eliminada correctamente.",
                icon: "success",
                timer: 1400,
                showConfirmButton: false,
            });
        } catch (error) {
            console.error("Error al eliminar reserva:", error);

            Swal.fire({
                title: "No se pudo eliminar",
                text:
                    error.response?.data?.mensaje ||
                    "Ocurrió un error al intentar eliminar la reserva.",
                icon: "error",
                confirmButtonText: "Aceptar",
            });
        }
    };

    useEffect(() => {
        cargarReservas();
    }, []);

    return (
        <Layout>
            <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
                            Reservas
                        </p>

                        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                            Listado de reservas
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                            Consulta las reservas registradas en el backend de Express y
                            MongoDB.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={cargarReservas}
                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
                        >
                            Actualizar listado
                        </button>
                        {autenticado && (
                            <Link
                                to="/reservas/nueva"
                                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
                            >
                                Nueva reserva
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {cargando && (
                <section className="grid gap-5 md:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, indice) => (
                        <div
                            key={indice}
                            className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <div className="h-4 w-24 rounded bg-slate-100" />
                            <div className="mt-4 h-7 w-2/3 rounded bg-slate-100" />
                            <div className="mt-8 h-16 rounded-2xl bg-slate-100" />
                            <div className="mt-4 h-16 rounded-2xl bg-slate-100" />
                        </div>
                    ))}
                </section>
            )}

            {!cargando && error && (
                <section className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
                    <p className="text-lg font-black">Error al cargar datos</p>

                    <p className="mt-2 text-sm leading-6">{error}</p>

                    <button
                        type="button"
                        onClick={cargarReservas}
                        className="mt-5 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
                    >
                        Reintentar
                    </button>
                </section>
            )}

            {!cargando && !error && reservas.length === 0 && (
                <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
                    <p className="text-xl font-black text-slate-950">
                        No hay reservas registradas
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                        Cuando registres una reserva desde el backend o desde el formulario,
                        aparecerá en esta sección.
                    </p>
                </section>
            )}

            {!cargando && !error && reservas.length > 0 && (
                <>
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Total de reservas:{" "}
                            <span className="font-bold text-slate-900">
                                {reservas.length}
                            </span>
                        </p>
                    </div>

                    <section className="grid gap-5 md:grid-cols-2">
                        {reservas.map((reserva) => (
                            <ReservaCard
                                key={reserva._id}
                                reserva={reserva}
                                onEliminar={handleEliminar}
                            />
                        ))}
                    </section>
                </>
            )}
        </Layout>
    );
};