/*
 * Supabase setup — run this SQL in the Supabase SQL editor:
 *
 * CREATE TABLE votes (
 *   id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 *   user_id    uuid NOT NULL UNIQUE,
 *   choice_1   text NOT NULL,
 *   choice_2   text NOT NULL,
 *   choice_3   text NOT NULL,
 *   updated_at timestamptz NOT NULL DEFAULT now()
 * );
 *
 * CREATE INDEX votes_updated_at_idx ON votes (updated_at DESC);
 *
 * ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
 *
 * CREATE POLICY "Public read votes" ON votes FOR SELECT USING (true);
 * CREATE POLICY "Upsert own vote" ON votes FOR INSERT WITH CHECK (true);
 * CREATE POLICY "Update own vote" ON votes FOR UPDATE USING (true);
 */

import { createClient } from "@supabase/supabase-js"

export type VoteRow = {
  id: string
  user_id: string
  choice_1: string
  choice_2: string
  choice_3: string
  updated_at: string
}

export type MyVote = {
  choice_1: string
  choice_2: string
  choice_3: string
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and add your Supabase credentials."
  )
}

export const supabase = createClient(
  supabaseUrl ?? "",
  supabaseAnonKey ?? ""
)
