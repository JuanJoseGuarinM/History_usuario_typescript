"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type FormState = {
  error: string | null;
  loading: boolean;
};

export default function RegisterPage() {
  const router = useRouter();
  const [state, setState] = useState<FormState>({
    error: null,
    loading: false,
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState({ error: null, loading: true });

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const payload: { error?: string } = await response.json();
      setState({
        error: payload.error ?? "No se pudo registrar",
        loading: false,
      });
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl bg-zinc-900 p-8 shadow-xl">
        <h1 className="text-3xl font-semibold">Crear cuenta</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Regístrate para gestionar tus productos.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="name">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {state.error ? (
            <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {state.error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={state.loading}
            className="w-full rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state.loading ? "Creando..." : "Crear cuenta"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-400">
          ¿Ya tienes cuenta?{" "}
          <a className="text-indigo-300 hover:text-indigo-200" href="/login">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}
