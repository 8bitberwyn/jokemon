import { useParams, Link } from "react-router-dom";

export default function BossDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section>
      <Link to="/bosses">Back to Bosses</Link>

      <h1>Boss Details</h1>
      <p>Boss ID: {id}</p>
      <p>Select up to 6 Jokemons for your team.</p>

      <button disabled>Challenge Boss</button>
    </section>
  );
}
