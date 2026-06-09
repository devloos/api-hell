import { createClient } from "@supabase/supabase-js";

export type VoteRow = {
  id: string;
  user_id: string;
  choice_1: string;
  choice_2: string;
  choice_3: string;
  updated_at: string;
};

export type MyVote = {
  choice_1: string;
  choice_2: string;
  choice_3: string;
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and add your Supabase credentials."
  );
}

export const supabase = createClient(supabaseUrl ?? "", supabaseAnonKey ?? "");
