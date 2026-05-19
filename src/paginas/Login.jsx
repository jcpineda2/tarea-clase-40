import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Layout } from "../componentes/layout/Layout";
import { Boton } from "../componentes/ui/Boton";
import { Campo } from "../componentes/ui/Campo";
import { useAuth } from "../contextos/AuthContext";
import { loginUsuario } from "../servicios/authServicio";

const formularioInicial = {
  correo: "",
  clave: "",
};

const validarFormulario = (formulario) => {
  const errores = {};

  if (!formulario.correo.trim()) {
    errores.correo = "Ingrese su correo.";
  }

  if (!formulario.clave.trim()) {
    errores.clave = "Ingrese su contraseña.";
  }

  return errores;
};

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { iniciarSesion } = useAuth();

  const [formulario, setFormulario] = useState(formularioInicial);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  const rutaDestino = location.state?.from?.pathname || "/reservas";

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
      return;
    }

    try {
      setEnviando(true);

      const datos = {
        correo: formulario.correo.trim(),
        clave: formulario.clave.trim(),
      };

      const respuesta = await loginUsuario(datos);

      if (!respuesta.token) {
        throw new Error("El backend no devolvió un token válido.");
      }

      iniciarSesion(respuesta.token);

      await Swal.fire({
        title: "Bienvenido",
        text: "Inicio de sesión exitoso.",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });

      navigate(rutaDestino, { replace: true });
    } catch (error) {
      console.error("Error al iniciar sesión:", error);

      Swal.fire({
        title: "No se pudo iniciar sesión",
        text:
          error.response?.data?.mensaje ||
          "Verifica tu correo, contraseña y que el backend esté activo.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Layout>
      <section className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_420px]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
            Acceso al sistema
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Iniciar sesión
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Ingresa con un usuario registrado en el backend para poder crear y
            editar reservas.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <Campo
              label="Correo"
              name="correo"
              type="email"
              value={formulario.correo}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              error={errores.correo}
              autoComplete="email"
            />

            <Campo
              label="Contraseña"
              name="clave"
              type="password"
              value={formulario.clave}
              onChange={handleChange}
              placeholder="Ingrese su contraseña"
              error={errores.clave}
              autoComplete="current-password"
            />

            <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Volver al inicio
              </Link>

              <Boton type="submit" disabled={enviando}>
                {enviando ? "Ingresando..." : "Ingresar"}
              </Boton>
            </div>
          </form>
        </div>


      </section>
    </Layout>
  );
};