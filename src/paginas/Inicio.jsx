import { Link } from "react-router-dom";
import { Layout } from "../componentes/layout/Layout";

export const Inicio = () => {
  return (
    <Layout>
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Gestión de espacios
            </p>

            <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Administra reservas de forma simple y ordenada.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Este frontend se conecta con tu API de Express y MongoDB para
              consultar, crear, modificar y eliminar reservas.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/reservas"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Ver reservas
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-100 via-white to-slate-100 p-6">
            <div className="rounded-2xl border border-white bg-white/80 p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">
                Backend conectado
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="text-sm text-slate-300">API</p>
                  <p className="mt-1 text-2xl font-black">
                    Express + MongoDB
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-sm text-slate-500">Frontend</p>
                  <p className="mt-1 text-2xl font-black text-slate-950">
                    React + Tailwind
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};