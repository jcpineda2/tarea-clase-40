import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { UsuarioCard } from "../componentes/usuarios/UsuarioCard";
import {
  eliminarUsuario,
  listarUsuarios,
} from "../servicios/usuariosServicio";

export const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await listarUsuarios();

      setUsuarios(datos);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudieron cargar los usuarios. Verifica que el backend esté activo."
      );
    } finally {
      setCargando(false);
    }
  };

  const handleEliminar = async (id) => {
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

      setUsuarios((usuariosActuales) =>
        usuariosActuales.filter((usuario) => usuario._id !== id)
      );

      Swal.fire({
        title: "Usuario eliminado",
        text: "El usuario fue eliminado correctamente.",
        icon: "success",
        timer: 1400,
        showConfirmButton: false,
      });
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
    cargarUsuarios();
  }, []);

  return (
    <Layout>
      <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Administración
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Usuarios del sistema
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Gestiona los usuarios que pueden acceder al sistema y administrar
              las reservas.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={cargarUsuarios}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
            >
              Actualizar listado
            </button>

            <Link
              to="/usuarios/nuevo"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
            >
              Nuevo usuario
            </Link>
          </div>
        </div>
      </section>

      {cargando && (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, indice) => (
            <div
              key={indice}
              className="h-64 animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="h-4 w-24 rounded bg-slate-100" />
              <div className="mt-4 h-7 w-2/3 rounded bg-slate-100" />
              <div className="mt-8 h-20 rounded-2xl bg-slate-100" />
              <div className="mt-5 h-10 rounded-xl bg-slate-100" />
            </div>
          ))}
        </section>
      )}

      {!cargando && error && (
        <section className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="text-lg font-black">Error al cargar usuarios</p>

          <p className="mt-2 text-sm leading-6">{error}</p>

          <button
            type="button"
            onClick={cargarUsuarios}
            className="mt-5 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Reintentar
          </button>
        </section>
      )}

      {!cargando && !error && usuarios.length === 0 && (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-xl font-black text-slate-950">
            No hay usuarios registrados
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Cuando registres usuarios desde el formulario, aparecerán en esta
            sección.
          </p>

          <Link
            to="/usuarios/nuevo"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Crear primer usuario
          </Link>
        </section>
      )}

      {!cargando && !error && usuarios.length > 0 && (
        <>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Total de usuarios:{" "}
              <span className="font-bold text-slate-900">
                {usuarios.length}
              </span>
            </p>
          </div>

          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {usuarios.map((usuario) => (
              <UsuarioCard
                key={usuario._id}
                usuario={usuario}
                onEliminar={handleEliminar}
              />
            ))}
          </section>
        </>
      )}
    </Layout>
  );
};