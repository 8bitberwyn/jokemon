
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  throw new Error("Missing Supabase environment variables");
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

const frontendUrl = process.env.FRONTEND_URL?.trim() || "http://localhost:5173";
const frontendOrigin = new URL(
  frontendUrl.replace(/^([\w-]+\.vercel\.app)(?=\/|$)/i, "https://$1")
).origin;

app.use(cors({ origin: frontendOrigin }));

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Jokemon API is running"
  });
});

app.get("/api/players", async (req, res) => {
  const token = req.headers.authorization
    ?.match(/^Bearer (\S+)$/i)?.[1];

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    const { data: viewer, error: authError } =
      await supabase.auth.getUser(token);

    if (authError || !viewer.user) {
      return res.sendStatus(401);
    }

    const { data: players, error } = await supabase
      .from("players")
      .select("id, username, created_at, last_active_at")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    res.set("Cache-Control", "no-store").json(players);

  } catch (error) {
    console.error("Unable to load players:", error);

    res.status(502).json({
      error: "Unable to load players"
    });
  }
});

export default app;
