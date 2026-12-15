import {
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";

import { AuthContext } from "./AuthContext";
import { supabase } from "../lib/supabase";
import {
  initialiseAuthOnce,
} from "../services/auth";

type Props = {
  children: ReactNode;
};

export function AuthProvider({ children }: Props) {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [attempt, setAttempt] =
    useState(0);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (mounted) {
          setUser(session?.user ?? null);
        }
      }
    );

    async function initialise() {
      try {
        setLoading(true);
        setError(null);

        const isAuthCallback =
          window.location.pathname === "/auth/callback";

        if (isAuthCallback) {
          const { data, error } =
            await supabase.auth.getSession();

          if (error) throw error;

          if (mounted) {
            setUser(data.session?.user ?? null);
          }
        } else {
          const currentUser =
            await initialiseAuthOnce();

          if (mounted) {
            setUser(currentUser);
          }
        }
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Authentication failed"
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void initialise();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [attempt]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        Loading Jokemon...
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div>
          <p>{error}</p>

          <button
            onClick={() =>
              setAttempt((previous) => previous + 1)
            }
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isGuest: user?.is_anonymous === true,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}