import { Link, useParams } from "react-router-dom";

export default function JokemonDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="w-full max-w-2xl space-y-4 self-center rounded-2xl bg-white/95 p-5 shadow-lg sm:p-8">
      <Link to="/collection" className="inline-flex min-h-11 items-center rounded-lg bg-slate-100 px-3 py-2 font-semibold hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2">
        Back to Collection
      </Link>

      <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Jokemon Details</h1>
      <p className="wrap-anywhere">Jokemon Instance ID: {id}</p>
    </section>
  );
}
