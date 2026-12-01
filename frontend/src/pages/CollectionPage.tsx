import { Link } from "react-router-dom";

const mockJokemons = [
  {
    id: "1",
    name: "Test Jokemon A",
    rarity: "Common",
    level: 1,
  },
  {
    id: "2",
    name: "Test Jokemon B",
    rarity: "Rare",
    level: 1,
  },
  {
    id: "3",
    name: "Test Jokemon C",
    rarity: "Mystic",
    level: 1,
  },
];

export default function CollectionPage() {
  return (
    <section>
      <h1>Your Collection</h1>

      <div className="collection-grid">
        {mockJokemons.map((jokemon) => (
          <Link
            key={jokemon.id}
            to={`/collection/${jokemon.id}`}
            className="jokemon-card"
          >
            <h2>{jokemon.name}</h2>
            <p>{jokemon.rarity}</p>
            <p>Level {jokemon.level}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
