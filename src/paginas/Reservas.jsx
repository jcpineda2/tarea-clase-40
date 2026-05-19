import { Layout } from "../componentes/layout/Layout";

export const Reservas = () => {
  return (
    <Layout>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
          Reservas
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-950">
          Listado de reservas
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          En la siguiente parte conectaremos esta pantalla con el endpoint
          <span className="font-semibold"> GET /reservas</span>.
        </p>
      </section>
    </Layout>
  );
};