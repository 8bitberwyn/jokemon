import { useEffect, useState } from "react";
import { getPlayers, type Player } from "../services/player";

function formatDate(value: string | null) {
  return value ? new Date(value).toLocaleString() : "Unknown";
}

export default function SearchPage() {
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getPlayers(controller.signal).then(
      rows => { if (!controller.signal.aborted) setPlayers(rows); },
      reason => {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason.message : "Could not load players.");
        }
      },
    );
    return () => controller.abort();
  }, [attempt]);

  const term = query.trim().toLowerCase();
  const matches = players?.filter(player =>
    player.username?.toLowerCase().includes(term) || player.id.toLowerCase().includes(term)
  );

  return (
    <section className="w-full max-w-4xl space-y-5 self-center rounded-2xl bg-white/95 p-5 shadow-lg sm:p-8">
      <h1 className="text-3xl font-bold">Search Players</h1>
      <input
        type="search"
        aria-label="Search by username or player ID"
        placeholder="Search by username or player ID"
        className="w-full rounded-lg border border-slate-400 bg-white p-3"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      {error ? (
        <div role="alert">
          {error}{" "}
          <button className="font-bold underline" onClick={() => {
            setError("");
            setAttempt(value => value + 1);
          }}>Retry</button>
        </div>
      ) : !matches ? (
        <p role="status">Loading players...</p>
      ) : matches.length === 0 ? (
        <p role="status">{players?.length ? "No matching players." : "No registered players yet."}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {matches.map(player => (
            <li key={player.id} className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="break-words text-xl font-bold">{player.username || "Unnamed player"}</h2>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt>Player ID</dt><dd className="break-all">{player.id}</dd>
                <dt>Created</dt><dd>{formatDate(player.created_at)}</dd>
                <dt>Last active</dt><dd>{formatDate(player.last_active_at)}</dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
