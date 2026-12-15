import { getSession } from "./auth";

export type Player = {
  id: string;
  username: string | null;
  created_at: string;
  last_active_at: string | null;
};

export async function getPlayers(signal: AbortSignal): Promise<Player[]> {
  const session = await getSession();
  if (!session) throw new Error("Missing session");

  const base = (import.meta.env.VITE_API_URL ?? "").replace(/(\/api)?\/?$/, "");
  const response = await fetch(`${base}/api/players`, {
    signal,
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (!response.ok) throw new Error("Could not load players");
  const players: Player[] = await response.json();
  return players.sort((a, b) => (a.username ?? "").localeCompare(b.username ?? ""));
}
