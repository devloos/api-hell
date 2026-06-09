import { BORDA_WEIGHTS } from "@/constants/platforms"
import type { VoteRow } from "@/lib/supabase"

export type ChartDatum = {
  platform: string
  score: number
}

export function computeBordaScores(votes: VoteRow[]): ChartDatum[] {
  const scores = new Map<string, number>()

  for (const vote of votes) {
    const choices = [vote.choice_1, vote.choice_2, vote.choice_3] as const
    choices.forEach((choice, index) => {
      scores.set(choice, (scores.get(choice) ?? 0) + BORDA_WEIGHTS[index])
    })
  }

  return [...scores.entries()]
    .map(([platform, score]) => ({ platform, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
}
