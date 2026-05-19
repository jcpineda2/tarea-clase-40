import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { Boton } from "../componentes/ui/Boton";
import { Campo } from "../componentes/ui/Campo";
import { crearUsuario } from "../servicios/usuariosServicio";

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

export const CrearUsuario = () => {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState(formularioInicial);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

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
        text: "Revisa los campos marcados antes de guardar el usuario.",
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

      await crearUsuario(datos);

      await Swal.fire({
        title: "Usuario creado",
        text: "El usuario fue registrado correctamente.",
        icon: "success",
        confirmButtonText: "Ver usuarios",
      });

      navigate("/usuarios");
    } catch (error) {
      console.error("Error al crear usuario:", error);

      Swal.fire({
        title: "No se pudo crear el usuario",
        text:
          error.response?.data?.mensaje ||
          "Ocurrió un error al intentar registrar el usuario.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Layout>
      <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Nuevo usuario
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Registrar usuario
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Crea un usuario que podrá iniciar sesión y administrar las
              reservas del sistema.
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
              {guardando ? "Guardando..." : "Guardar usuario"}
            </Boton>
          </div>
        </form>

      </section>
    </Layout>
  );
};