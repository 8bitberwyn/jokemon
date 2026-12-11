export default function WishPage() {
  return (
    <section className="w-full max-w-2xl space-y-4 self-center rounded-2xl bg-white/95 p-5 shadow-lg sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Wish</h1>
      <p>Open Wishballs to discover new Jokemons.</p>

      <button disabled className="min-h-11 w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">
        Open Wishball
      </button>
    </section>
  );
}
