import { useState } from "react";
import { Link } from "react-router-dom";

import PageLayout from "../layouts/PageLayout";
import { useAuth } from "../hooks/useAuth";

import {
  linkGoogleAccount,
  signInWithGoogle,
} from "../services/auth";

import {
  saveOAuthState,
  clearOAuthState,
} from "../services/oAuthState";

import Logo from "../assets/bg/logo.png";

export default function HomePage() {
  const { user, isGuest } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLinkGoogle() {
    if (!user || !isGuest) return;

    setLoading(true);
    setError("");

    try {
      saveOAuthState({
        mode: "link",
        previousUserId: user.id,
        createdAt: Date.now(),
      });

      await linkGoogleAccount();
    } catch (err) {
      clearOAuthState();

      setError(
        err instanceof Error
          ? err.message
          : "Unable to link Google account"
      );

      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    if (!user) return;

    if (isGuest) {
      const confirmed = window.confirm(
        "This will switch to your selected Google " +
        "account. Your current guest progress " +
        "will not be transferred. Continue?"
      );

      if (!confirmed) return;
    }

    setLoading(true);
    setError("");

    try {
      saveOAuthState({
        mode: "login",
        previousUserId: user.id,
        createdAt: Date.now(),
      });

      await signInWithGoogle();
    } catch (err) {
      clearOAuthState();

      setError(
        err instanceof Error
          ? err.message
          : "Google authentication failed"
      );

      setLoading(false);
    }
  }
  return (
    <PageLayout>
      <img src={Logo} alt="Jokemon" className="h-auto w-full" />
      <section className="m-auto w-full max-w-lg space-y-5 rounded-2xl bg-white/95 p-6 shadow-lg">


        {isGuest && (
          <div className="space-y-2">
            <p>Save your current adventure by linking your account below!</p>

            <button
              onClick={handleLinkGoogle}
              disabled={loading}
              className="w-full rounded-lg bg-slate-900 p-3 font-semibold text-white disabled:opacity-50"
            >
              Link Google Account
            </button>
          </div>
        )}

        <div className="space-y-2">

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full rounded-lg border p-3 font-semibold disabled:opacity-50"
          >
            Login to Existing Google Account
          </button>

          <p className="text-sm text-gray-600">
            Switch to another existing Google account
            instead of keeping your current progress.
          </p>

        </div>

        {loading && (
          <p>Connecting to Google...</p>
        )}

        {error && (
          <p className="text-red-600">
            {error}
          </p>
        )}

        <Link to="/">
          Continue playing
        </Link>

      </section>
    </PageLayout>

  );
}
