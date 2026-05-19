import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { Boton } from "../componentes/ui/Boton";
import { Campo } from "../componentes/ui/Campo";
import {
  actualizarUsuario,
  obtenerDetalleUsuario,
} from "../servicios/usuariosServicio";

const formularioInicial = {
  nombre: "",
  correo: "",
  clave: "",
  confirmarClave: "",
};

const validarCorreo = (correo) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
};

const validarFormulario = (formulario) => {
  const errores = {};

  if (!formulario.nombre.trim()) {
    errores.nombre = "Ingrese el nombre del usuario.";
  } else if (formulario.nombre.trim().length < 3) {
    errores.nombre = "El nombre debe tener al menos 3 caracteres.";
  }

  if (!formulario.correo.trim()) {
    errores.correo = "Ingrese el correo del usuario.";
  } else if (!validarCorreo(formulario.correo.trim())) {
    errores.correo = "Ingrese un correo válido.";
  }

  if (!formulario.clave.trim()) {
    errores.clave = "Ingrese una contraseña.";
  } else if (formulario.clave.trim().length < 4) {
    errores.clave = "La contraseña debe tener al menos 4 caracteres.";
  }

  if (!formulario.confirmarClave.trim()) {
    errores.confirmarClave = "Confirme la contraseña.";
  } else if (formulario.clave !== formulario.confirmarClave) {
    errores.confirmarClave = "Las contraseñas no coinciden.";
  }

  return errores;
};

export const EditarUsuario = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState(formularioInicial);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const cargarUsuario = async () => {
    try {
      setCargando(true);
      setError("");

      const usuario = await obtenerDetalleUsuario(id);

      if (!usuario) {
        setError("No se encontró el usuario solicitado.");
        return;
      }

      setFormulario({
        nombre: usuario.nombre || "",
        correo: usuario.correo || "",
        clave: usuario.clave || "",
        confirmarClave: usuario.clave || "",
      });
    } catch (error) {
      console.error("Error al cargar usuario:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudo cargar el usuario seleccionado."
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
        text: "Revisa los campos marcados antes de actualizar el usuario.",
        icon: "warning",
        confirmButtonText: "Entendido",
      });

      return;
    }

    try {
      setGuardando(true);

      const datos = {
        nombre: formulario.nombre.trim(),
        correo: formulario.correo.trim().toLowerCase(),
        clave: formulario.clave.trim(),
      };

      await actualizarUsuario(id, datos);

      await Swal.fire({
        title: "Usuario actualizado",
        text: "Los datos del usuario fueron modificados correctamente.",
        icon: "success",
        confirmButtonText: "Ver usuarios",
      });

      navigate("/usuarios");
    } catch (error) {
      console.error("Error al actualizar usuario:", error);

      Swal.fire({
        title: "No se pudo actualizar",
        text:
          error.response?.data?.mensaje ||
          "Ocurrió un error al intentar modificar el usuario.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    } finally {
      setGuardando(false);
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
              Editar usuario
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Modificar datos del usuario
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Actualiza el nombre, correo y contraseña del usuario seleccionado.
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
            <div className="h-5 w-40 rounded bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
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

      {!cargando && !error && (
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5">
              <Campo
                label="Nombre"
                name="nombre"
                value={formulario.nombre}
                onChange={handleChange}
                placeholder="Ej: Jonathan Pineda"
                error={errores.nombre}
                autoComplete="name"
              />

              <Campo
                label="Correo"
                name="correo"
                type="email"
                value={formulario.correo}
                onChange={handleChange}
                placeholder="usuario@ejemplo.com"
                error={errores.correo}
                autoComplete="email"
              />

              <Campo
                label="Contraseña"
                name="clave"
                type="password"
                value={formulario.clave}
                onChange={handleChange}
                placeholder="Ingrese una contraseña"
                error={errores.clave}
                autoComplete="new-password"
              />

              <Campo
                label="Confirmar contraseña"
                name="confirmarClave"
                type="password"
                value={formulario.confirmarClave}
                onChange={handleChange}
                placeholder="Repita la contraseña"
                error={errores.confirmarClave}
                autoComplete="new-password"
              />
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link
                to="/usuarios"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancelar
              </Link>

              <Boton type="submit" disabled={guardando}>
                {guardando ? "Actualizando..." : "Actualizar usuario"}
              </Boton>
            </div>
          </form>

        </section>
      )}
    </Layout>
  );
};