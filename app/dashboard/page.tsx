import { listProducts } from "@/lib/data";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Image from "next/image";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const priceFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
});

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const products = await listProducts();

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div>
            <p className="text-sm text-zinc-400">Hola, {user.name}</p>
            <h1 className="text-2xl font-semibold">Dashboard de productos</h1>
          </div>
          <form action="/api/auth/logout" method="post">
            <button className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500">
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900"
            >
              <div className="relative h-44 w-full bg-zinc-800">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    width={800}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div>
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <p className="mt-2 text-sm text-zinc-400">
                    {product.description}
                  </p>
                </div>
                <p className="text-base font-semibold text-indigo-300">
                  {priceFormatter.format(product.price_cents / 100)}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
