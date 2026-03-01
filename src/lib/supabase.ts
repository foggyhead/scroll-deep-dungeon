import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase =
  url && anonKey ? createClient(url, anonKey) : (null as ReturnType<typeof createClient> | null);

export interface ScoreRow {
  id: string;
  survival_seconds: number;
  created_at: string;
}
