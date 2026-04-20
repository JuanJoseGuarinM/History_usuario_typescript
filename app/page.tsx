export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-white">
      <main className="w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900 p-10 shadow-xl">
        <span className="text-sm uppercase tracking-[0.3em] text-zinc-400">
          Proyecto de Auth + Productos
        </span>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">
          Registro, login y dashboard con Postgres
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          Flujos claros, hash seguro de contraseñas y tarjetas de productos
          guardadas en la base de datos.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
            href="/register"
          >
            Crear cuenta
          </a>
          <a
            className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-zinc-500"
            href="/login"
          >
            Iniciar sesión
          </a>
        </div>
      </main>
    </div>
  );
}
