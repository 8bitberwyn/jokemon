import Logo from "../assets/bg/logo.png";

export default function HomePage() {
  return (
    <section className="flex flex-1 items-center justify-center">
      <h1 className="w-full max-w-3xl">
        <img src={Logo} alt="Jokemon" className="h-auto w-full" />
      </h1>
    </section>
  );
}
