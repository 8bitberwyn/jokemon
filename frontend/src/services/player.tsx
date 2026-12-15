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

  const configured = (import.meta.env.VITE_API_URL ?? "").trim();
  if (!configured && import.meta.env.PROD) {
    throw new Error("The player API URL is missing from this build.");
  }
  const base = configured
    .replace(/^([\w-]+\.vercel\.app)(?=\/|$)/i, "https://$1")
    .replace(/(\/api)?\/?$/, "");
  const response = await fetch(`${base}/api/players`, {
    signal,
    headers: { Authorization: `Bearer ${session.access_token}` },
  }).catch(() => {
    throw new Error("Could not reach the player API. Check the network connection and CORS settings.");
  });
  if (response.status === 401) throw new Error("The player API rejected your session (401).");
  if (!response.ok) throw new Error(`The player API returned HTTP ${response.status}.`);
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("Expected player data but received a web page. Check the API URL.");
  }
  const players: Player[] = await response.json();
  return players.sort((a, b) => (a.username ?? "").localeCompare(b.username ?? ""));
}
