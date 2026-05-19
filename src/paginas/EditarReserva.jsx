import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { Boton } from "../componentes/ui/Boton";
import { Campo } from "../componentes/ui/Campo";
import {
    actualizarReserva,
    obtenerDetalleReserva,
} from "../servicios/reservasServicio";
import { formatearFechaParaInput } from "../utilidades/fechas";

const formularioInicial = {
    lugar: "",
    solicitante: "",
    fecha_ini: "",
    fecha_fin: "",
};

const validarFormulario = (formulario) => {
    const errores = {};

    if (!formulario.lugar.trim()) {
        errores.lugar = "Ingrese el lugar de la reserva.";
    } else if (formulario.lugar.trim().length < 3) {
        errores.lugar = "El lugar debe tener al menos 3 caracteres.";
    }

    if (!formulario.solicitante.trim()) {
        errores.solicitante = "Ingrese el nombre del solicitante.";
    } else if (formulario.solicitante.trim().length < 3) {
        errores.solicitante = "El solicitante debe tener al menos 3 caracteres.";
    }

    if (!formulario.fecha_ini) {
        errores.fecha_ini = "Seleccione la fecha de inicio.";
    }

    if (!formulario.fecha_fin) {
        errores.fecha_fin = "Seleccione la fecha de finalización.";
    }

    if (formulario.fecha_ini && formulario.fecha_fin) {
        const fechaInicio = new Date(formulario.fecha_ini);
        const fechaFin = new Date(formulario.fecha_fin);

        if (fechaFin < fechaInicio) {
            errores.fecha_fin =
                "La fecha de finalización no puede ser anterior a la fecha de inicio.";
        }
    }

    return errores;
};

export const EditarReserva = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formulario, setFormulario] = useState(formularioInicial);
    const [errores, setErrores] = useState({});
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    const cargarReserva = async () => {
        try {
            setCargando(true);
            setError("");

            const reserva = await obtenerDetalleReserva(id);

            if (!reserva) {
                setError("No se encontró la reserva solicitada.");
                return;
            }

            setFormulario({
                lugar: reserva.lugar || "",
                solicitante: reserva.nombre || "",
                fecha_ini: formatearFechaParaInput(reserva.fechaInicio),
                fecha_fin: formatearFechaParaInput(reserva.fechaFin),
            });
        } catch (error) {
            console.error("Error al cargar reserva:", error);

            setError(
                error.response?.data?.mensaje ||
                "No se pudo cargar la reserva seleccionada."
            );
        } finally {
            setCargando(false);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormulario((formularioActual) => ({
            ...formularioActual,
            [name]: value,
        }));

        setErrores((erroresActuales) => ({
            ...erroresActuales,
            [name]: "",
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const erroresValidacion = validarFormulario(formulario);

        if (Object.keys(erroresValidacion).length > 0) {
            setErrores(erroresValidacion);

            Swal.fire({
                title: "Formulario incompleto",
                text: "Revisa los campos marcados antes de actualizar la reserva.",
                icon: "warning",
                confirmButtonText: "Entendido",
            });

            return;
        }

        try {
            setGuardando(true);

            const datos = {
                lugar: formulario.lugar.trim(),
                solicitante: formulario.solicitante.trim(),
                fecha_ini: formulario.fecha_ini,
                fecha_fin: formulario.fecha_fin,
            };

            await actualizarReserva(id, datos);

            await Swal.fire({
                title: "Reserva actualizada",
                text: "Los datos de la reserva fueron modificados correctamente.",
                icon: "success",
                confirmButtonText: "Ver reservas",
            });

            navigate("/reservas");
        } catch (error) {
            console.error("Error al actualizar reserva:", error);

            Swal.fire({
                title: "No se pudo actualizar",
                text:
                    error.response?.data?.mensaje ||
                    "Ocurrió un error al intentar modificar la reserva.",
                icon: "error",
                confirmButtonText: "Aceptar",
            });
        } finally {
            setGuardando(false);
        }
    };

    useEffect(() => {
        cargarReserva();
    }, [id]);

    return (
        <Layout>
            <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
                            Editar reserva
                        </p>

                        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                            Modificar datos de la reserva
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                            Actualiza el lugar, solicitante y rango de fechas de la reserva
                            seleccionada.
                        </p>
                    </div>

                    <Link
                        to="/reservas"
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
                    >
                        Volver al listado
                    </Link>
                </div>
            </section>

            {cargando && (
                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="animate-pulse space-y-5">
                        <div className="h-5 w-40 rounded bg-slate-100" />
                        <div className="h-12 rounded-xl bg-slate-100" />
                        <div className="h-12 rounded-xl bg-slate-100" />
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="h-12 rounded-xl bg-slate-100" />
                            <div className="h-12 rounded-xl bg-slate-100" />
                        </div>
                    </div>
                </section>
            )}

            {!cargando && error && (
                <section className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
                    <p className="text-lg font-black">No se pudo cargar la reserva</p>

                    <p className="mt-2 text-sm leading-6">{error}</p>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={cargarReserva}
                            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
                        >
                            Reintentar
                        </button>

                        <Link
                            to="/reservas"
                            className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                        >
                            Volver al listado
                        </Link>
                    </div>
                </section>
            )}

            {!cargando && !error && (
                <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                    >
                        <div className="grid gap-5">
                            <Campo
                                label="Lugar"
                                name="lugar"
                                value={formulario.lugar}
                                onChange={handleChange}
                                placeholder="Ej: Sala de reuniones"
                                error={errores.lugar}
                            />

                            <Campo
                                label="Solicitante"
                                name="solicitante"
                                value={formulario.solicitante}
                                onChange={handleChange}
                                placeholder="Ej: Jonathan Pineda"
                                error={errores.solicitante}
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                <Campo
                                    label="Fecha de inicio"
                                    name="fecha_ini"
                                    type="date"
                                    value={formulario.fecha_ini}
                                    onChange={handleChange}
                                    error={errores.fecha_ini}
                                />

                                <Campo
                                    label="Fecha de finalización"
                                    name="fecha_fin"
                                    type="date"
                                    value={formulario.fecha_fin}
                                    onChange={handleChange}
                                    error={errores.fecha_fin}
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <Link
                                to="/reservas"
                                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Cancelar
                            </Link>

                            <Boton type="submit" disabled={guardando}>
                                {guardando ? "Actualizando..." : "Actualizar reserva"}
                            </Boton>
                        </div>
                    </form>

                    <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
                            Información
                        </p>

                        <h2 className="mt-2 text-xl font-black text-slate-950">
                            Edición de reserva
                        </h2>

                        <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
                            <p>
                                Esta pantalla primero consulta el detalle con{" "}
                                <span className="font-semibold text-slate-800">
                                    GET /reservas/:id
                                </span>{" "}
                                y luego actualiza con{" "}
                                <span className="font-semibold text-slate-800">
                                    PUT /reservas/:id
                                </span>
                                .
                            </p>

                            <div className="rounded-2xl bg-slate-50 p-4">
                                <p className="font-bold text-slate-800">Datos enviados</p>

                                <pre className="mt-3 overflow-x-auto text-xs text-slate-600">
                                    {`{
  "lugar": "...",
  "solicitante": "...",
  "fecha_ini": "YYYY-MM-DD",
  "fecha_fin": "YYYY-MM-DD"
}`}
                                </pre>
                            </div>
                        </div>
                    </aside>
                </section>
            )}
        </Layout>
    );
};