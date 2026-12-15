import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { supabase } from "../lib/supabase";

import {
  getOAuthState,
  clearOAuthState,
} from "../services/oAuthState";

export default function AuthCallbackPage() {
  const navigate = useNavigate();

  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function completeAuthentication() {
      try {
        const params = new URLSearchParams(
          window.location.search
        );

        const hash = new URLSearchParams(
          window.location.hash.slice(1)
        );

        const oauthError =
          params.get("error") ||
          hash.get("error");

        if (oauthError) {
          throw new Error(
            params.get("error_description") ||
            hash.get("error_description") ||
            "Google authentication failed"
          );
        }

        const operation = getOAuthState();

        if (!operation) {
          throw new Error(
            "Authentication request expired. Try again."
          );
        }

        const { data, error } =
          await supabase.auth.getUser();

        if (error) throw error;

        const user = data.user;

        if (!user) {
          throw new Error("No authenticated user");
        }

        const hasGoogleIdentity =
          user.identities?.some(
            (identity) =>
              identity.provider === "google"
          );

        if (user.is_anonymous || !hasGoogleIdentity) {
          throw new Error(
            "Google authentication was not completed"
          );
        }

        if (operation.mode === "link") {
          if (user.id !== operation.previousUserId) {
            throw new Error(
              "Unexpected account change"
            );
          }

          const { error: refreshError } =
            await supabase.auth.refreshSession();

          if (refreshError) throw refreshError;
        }

        if (cancelled) return;

        clearOAuthState();

        navigate("/profile", {
          replace: true,
        });
      } catch (err) {
        if (cancelled) return;

        clearOAuthState();

        setError(
          err instanceof Error
            ? err.message
            : "Authentication failed"
        );
      }
    }

    void completeAuthentication();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <div className="grid min-h-screen place-items-center">

      <div className="max-w-md space-y-4 rounded-xl bg-white p-6">

        {error ? (
          <>
            <h1 className="text-xl font-bold">
              Authentication Failed
            </h1>

            <p>{error}</p>

            <p>
              If this Google account is already
              registered, try logging into it
              instead.
            </p>

            <Link to="/login">
              Return to login
            </Link>
          </>
        ) : (
          <p>Completing Google authentication...</p>
        )}

      </div>

    </div>
  );
}