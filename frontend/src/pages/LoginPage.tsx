import PageLayout from "../layouts/PageLayout";

export default function LoginPage() {
  return (
    <PageLayout>
      <section className="m-auto w-full max-w-lg space-y-4 rounded-2xl bg-white/95 p-5 shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Jokemon</h1>
        <p>Begin your adventure.</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <button disabled className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
            Play as Guest
          </button>
          <button disabled className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
            Continue with Google
          </button>
        </div>
      </section>
    </PageLayout>
  );
}
