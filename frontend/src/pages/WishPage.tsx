import Home from "../assets/bg/home.png"

export default function WishPage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${Home})` }}>
      <h1>Wish</h1>
      <p>Open Wishballs to discover new Jokemons.</p>

      <button disabled>Open Wishball</button>
    </section>
  );
}
