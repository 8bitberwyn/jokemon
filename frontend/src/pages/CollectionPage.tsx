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

const images = Object.entries(
  import.meta.glob<string>("/src/assets/**/*.{png,jpg,jpeg,webp,gif,svg}", {
    eager: true,
    query: "?url",
    import: "default",
  })
);

export default function CollectionPage() {
  return (
    <section className="space-y-5 rounded-2xl bg-white/95 p-4 shadow-lg sm:space-y-6 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Your Collection</h1>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {mockJokemons.map((jokemon) => (
          <Link
            key={jokemon.id}
            to={`/collection/${jokemon.id}`}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5"
          >
            <h2 className="font-semibold wrap-anywhere">{jokemon.name}</h2>
            <p>{jokemon.rarity}</p>
            <p>Level {jokemon.level}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {images.map(([path, src]) => (
          <div className="aspect-square min-w-0 rounded-xl border border-slate-200 bg-slate-100 p-2 sm:p-3" key={path}>
            <img
              src={src}
              alt={path.split("/").pop()}
              className="size-full object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
