import { Layout } from "../componentes/layout/Layout";

export const Login = () => {
  return (
    <Layout>
      <section className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
          Acceso
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-950">
          Iniciar sesión
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          En la siguiente parte conectaremos este formulario con
          <span className="font-semibold"> POST /usuarios/login</span>.
        </p>
      </section>
    </Layout>
  );
};