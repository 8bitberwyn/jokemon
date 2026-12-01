import { useParams, Link } from "react-router-dom";

export default function JokemonDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section>
      <Link to="/collection">Back to Collection</Link>

      <h1>Jokemon Details</h1>
      <p>Jokemon Instance ID: {id}</p>
    </section>
  );
}
