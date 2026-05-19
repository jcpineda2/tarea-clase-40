import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { Boton } from "../componentes/ui/Boton";
import { DetalleUsuarioItem } from "../componentes/usuarios/DetalleUsuarioItem";
import {
  eliminarUsuario,
  obtenerDetalleUsuario,
} from "../servicios/usuariosServicio";

export const DetalleUsuario = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarUsuario = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerDetalleUsuario(id);

      if (!datos) {
        setError("No se encontró el usuario solicitado.");
        return;
      }

      setUsuario(datos);
    } catch (error) {
      console.error("Error al cargar detalle del usuario:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudo cargar el detalle del usuario."
      );
    } finally {
      setCargando(false);
    }
  };

  const handleEliminar = async () => {
    const confirmacion = await Swal.fire({
      title: "¿Eliminar usuario?",
      text: "Esta acción eliminará el usuario seleccionado.",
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
      await eliminarUsuario(id);

      await Swal.fire({
        title: "Usuario eliminado",
        text: "El usuario fue eliminado correctamente.",
        icon: "success",
        timer: 1400,
        showConfirmButton: false,
      });

      navigate("/usuarios");
    } catch (error) {
      console.error("Error al eliminar usuario:", error);

      Swal.fire({
        title: "No se pudo eliminar",
        text:
          error.response?.data?.mensaje ||
          "Ocurrió un error al intentar eliminar el usuario.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  useEffect(() => {
    cargarUsuario();
  }, [id]);

  return (
    <Layout>
      <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Detalle de usuario
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Información del usuario
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Consulta los datos principales del usuario registrado en el
              sistema.
            </p>
          </div>

          <Link
            to="/usuarios"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            Volver al listado
          </Link>
        </div>
      </section>

      {cargando && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="animate-pulse space-y-5">
            <div className="h-6 w-52 rounded bg-slate-100" />
            <div className="h-10 w-2/3 rounded bg-slate-100" />
            <div className="grid gap-5 md:grid-cols-2">
              <div className="h-28 rounded-2xl bg-slate-100" />
              <div className="h-28 rounded-2xl bg-slate-100" />
              <div className="h-28 rounded-2xl bg-slate-100" />
            </div>
          </div>
        </section>
      )}

      {!cargando && error && (
        <section className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="text-lg font-black">No se pudo cargar el usuario</p>

          <p className="mt-2 text-sm leading-6">{error}</p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={cargarUsuario}
              className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
            >
              Reintentar
            </button>

            <Link
              to="/usuarios"
              className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            >
              Volver al listado
            </Link>
          </div>
        </section>
      )}

      {!cargando && !error && usuario && (
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
                  Usuario registrado
                </p>

                <h2 className="mt-2 text-2xl font-black text-slate-950">
                  {usuario.nombre}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Código interno:{" "}
                  <span className="font-semibold text-slate-700">
                    {usuario._id}
                  </span>
                </p>
              </div>

              <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                Activo
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <DetalleUsuarioItem etiqueta="Nombre" valor={usuario.nombre} />

              <DetalleUsuarioItem etiqueta="Correo" valor={usuario.correo} />

              <DetalleUsuarioItem
                etiqueta="ID interno"
                valor={usuario._id}
              />
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link
                to="/usuarios"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Volver
              </Link>

              <Link
                to={`/usuarios/${usuario._id}/editar`}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
              >
                Editar usuario
              </Link>
            </div>
          </article>

        </section>
      )}
    </Layout>
  );
};