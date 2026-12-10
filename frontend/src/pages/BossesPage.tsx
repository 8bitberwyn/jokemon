import Home from "../assets/bg/home.png"

export default function BossesPage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${Home})` }}>
      <h1>Boss Battles</h1>
      <p>Assemble your team and challenge daily bosses.</p>
    </section>
  );
}
