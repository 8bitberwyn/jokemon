export type OAuthState = {
  mode: "link" | "login";
  previousUserId: string;
  switchToken?: string;
  createdAt: number;
};

const STORAGE_KEY = "jokemon_oauth_state";

export function saveOAuthState(state: OAuthState) {
  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state)
  );
}

export function getOAuthState(): OAuthState | null {
  const stored = sessionStorage.getItem(STORAGE_KEY);

  if (!stored) return null;

  try {
    const state = JSON.parse(stored) as OAuthState;

    if (Date.now() - state.createdAt > 10 * 60 * 1000) {
      clearOAuthState();
      return null;
    }

    return state;
  } catch {
    clearOAuthState();
    return null;
  }
}

export function clearOAuthState() {
  sessionStorage.removeItem(STORAGE_KEY);
}