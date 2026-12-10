import { Link } from "react-router-dom";
import Home from "../assets/bg/home.png"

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

const images = Object.entries(
  import.meta.glob("/src/assets/**/*.{png,jpg,jpeg,webp,gif,svg}", {
    eager: true,
    query: "?url",
    import: "default",
  })
);

export default function CollectionPage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${Home})` }}>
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

      {/* All assets images */}
      <div className="collection-grid">
        {images.map(([path, src]) => (
          <div className="jokemon-card bg-blue-500" key={path}>
            <img
              src={src}
              alt={path.split("/").pop()}
              className="jokemon-image bg-blue-100"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}