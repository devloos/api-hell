import { useMemo } from "react"

import { ResultsChart } from "@/components/ResultsChart"
import { VotingForm } from "@/components/VotingForm"
import { Separator } from "@/components/ui/separator"
import { computeBordaScores } from "@/lib/borda"
import { getOrCreateUserId } from "@/lib/session"
import { useVotes } from "@/hooks/useVotes"

export default function App() {
  const userId = useMemo(() => getOrCreateUserId(), [])
  const { votes, myVote, submitVote, isLoading, isSubmitting, error } =
    useVotes(userId)
  const chartData = useMemo(() => computeBordaScores(votes), [votes])

  const myPicks = myVote
    ? ([myVote.choice_1, myVote.choice_2, myVote.choice_3] as [
        string,
        string,
        string,
      ])
    : null

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
        <header className="space-y-2 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Developer Poll
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            The Worst E-Commerce Third-Party Platforms/APIs to Work With
          </h1>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground">
            Rank the platforms that have caused you the most pain. Results update
            live as developers vote.
          </p>
        </header>

        {error && (
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="py-16 text-center text-sm text-muted-foreground">
            Loading results...
          </div>
        ) : (
          <>
            <ResultsChart data={chartData} totalVotes={votes.length} />
            <Separator />
            <VotingForm
              initialPicks={myPicks}
              hasExistingVote={!!myVote}
              isSubmitting={isSubmitting}
              onSubmit={submitVote}
            />
          </>
        )}
      </div>
    </main>
  )
}
