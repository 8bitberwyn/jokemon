import { useParams, Link } from "react-router-dom";

import Home from "../assets/bg/home.png"

export default function JokemonDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${Home})` }}>
      <Link to="/collection">Back to Collection</Link>

      <h1>Jokemon Details</h1>
      <p>Jokemon Instance ID: {id}</p>
    </section>
  );
}
