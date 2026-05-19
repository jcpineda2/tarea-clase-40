import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { DetalleReservaItem } from "../componentes/reservas/DetalleReservaItem";
import { Boton } from "../componentes/ui/Boton";
import {
  eliminarReserva,
  obtenerDetalleReserva,
} from "../servicios/reservasServicio";
import { formatearFecha, formatearFechaCorta } from "../utilidades/fechas";

export const DetalleReserva = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reserva, setReserva] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarReserva = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerDetalleReserva(id);

      if (!datos) {
        setError("No se encontró la reserva solicitada.");
        return;
      }

      setReserva(datos);
    } catch (error) {
      console.error("Error al cargar detalle de reserva:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudo cargar el detalle de la reserva."
      );
    } finally {
      setCargando(false);
    }
  };

  const handleEliminar = async () => {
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

      await Swal.fire({
        title: "Reserva eliminada",
        text: "La reserva fue eliminada correctamente.",
        icon: "success",
        timer: 1400,
        showConfirmButton: false,
      });

      navigate("/reservas");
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
    cargarReserva();
  }, [id]);

  return (
    <Layout>
      <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Detalle de reserva
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Información de la reserva
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Consulta los datos completos registrados para esta reserva.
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
            <div className="h-6 w-56 rounded bg-slate-100" />
            <div className="h-10 w-2/3 rounded bg-slate-100" />
            <div className="grid gap-5 md:grid-cols-2">
              <div className="h-28 rounded-2xl bg-slate-100" />
              <div className="h-28 rounded-2xl bg-slate-100" />
              <div className="h-28 rounded-2xl bg-slate-100" />
              <div className="h-28 rounded-2xl bg-slate-100" />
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

      {!cargando && !error && reserva && (
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
                  Reserva registrada
                </p>

                <h2 className="mt-2 text-2xl font-black text-slate-950">
                  {reserva.lugar}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Código interno:{" "}
                  <span className="font-semibold text-slate-700">
                    {reserva._id}
                  </span>
                </p>
              </div>

              <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                Activa
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <DetalleReservaItem
                etiqueta="Lugar"
                valor={reserva.lugar}
              />

              <DetalleReservaItem
                etiqueta="Solicitante"
                valor={reserva.nombre}
              />

              <DetalleReservaItem
                etiqueta="Fecha de inicio"
                valor={formatearFecha(reserva.fechaInicio)}
              />

              <DetalleReservaItem
                etiqueta="Fecha de finalización"
                valor={formatearFecha(reserva.fechaFin)}
              />
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link
                to="/reservas"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Volver
              </Link>

              <Link
                to={`/reservas/${reserva._id}/editar`}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
              >
                Editar reserva
              </Link>
            </div>
          </article>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Resumen
            </p>

            <h2 className="mt-2 text-xl font-black text-slate-950">
              Datos principales
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Rango reservado
                </p>

                <p className="mt-2 font-bold text-slate-900">
                  {formatearFechaCorta(reserva.fechaInicio)} —{" "}
                  {formatearFechaCorta(reserva.fechaFin)}
                </p>
              </div>

              <p>
                Desde esta pantalla puedes revisar la reserva, editarla o
                eliminarla si ya no corresponde mantenerla.
              </p>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-6">
              <Boton
                variante="peligro"
                className="w-full"
                onClick={handleEliminar}
              >
                Eliminar reserva
              </Boton>
            </div>
          </aside>
        </section>
      )}
    </Layout>
  );
};