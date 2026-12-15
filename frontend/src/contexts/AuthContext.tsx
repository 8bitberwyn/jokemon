import { createContext } from "react";
import type { User } from "@supabase/supabase-js";

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  error: string | null;
  isGuest: boolean;
};

export const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  );