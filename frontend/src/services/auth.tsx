import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

export async function signInAsGuest() {
  const { data, error } =
    await supabase.auth.signInAnonymously();

  if (error) throw error;

  return data.user;
}

export async function getSession() {
  const { data, error } =
    await supabase.auth.getSession();

  if (error) throw error;

  return data.session;
}

export async function signOut() {
  const { error } =
    await supabase.auth.signOut({
      scope: "local",
    });

  if (error) throw error;
}

async function initialiseAuth(): Promise<User> {
  const session = await getSession();

  if (session) {
    return session.user;
  }

  const user = await signInAsGuest();

  if (!user) {
    throw new Error("Failed to create guest account");
  }

  return user;
}

let initialisationPromise: Promise<User> | null = null;

export function initialiseAuthOnce() {
  if (!initialisationPromise) {
    initialisationPromise = initialiseAuth()
      .finally(() => {
        initialisationPromise = null;
      });
  }

  return initialisationPromise;
}

export async function linkGoogleAccount() {
  const { data, error } =
    await supabase.auth.linkIdentity({
      provider: "google",
      options: {
        redirectTo:
          `${window.location.origin}/auth/callback`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });

  if (error) throw error;

  return data;
}

export async function signInWithGoogle() {
  const { data, error } =
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo:
          `${window.location.origin}/auth/callback`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });

  if (error) throw error;

  return data;
}