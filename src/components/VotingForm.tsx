import { useCallback, useState } from "react"

import { PlatformRankPicker } from "@/components/PlatformRankPicker"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Platform } from "@/constants/platforms"

type Picks = [Platform | null, Platform | null, Platform | null]

type VotingFormProps = {
  initialPicks?: [string, string, string] | null
  hasExistingVote: boolean
  isSubmitting: boolean
  onSubmit: (picks: [Platform, Platform, Platform]) => Promise<boolean>
}

export function VotingForm({
  initialPicks,
  hasExistingVote,
  isSubmitting,
  onSubmit,
}: VotingFormProps) {
  const [picks, setPicks] = useState<Picks>([null, null, null])
  const [submitted, setSubmitted] = useState(false)

  const handleChange = useCallback((next: Picks) => {
    setPicks(next)
    setSubmitted(false)
  }, [])

  const isComplete = picks.every((pick): pick is Platform => pick !== null)

  async function handleSubmit() {
    if (!isComplete) return
    const success = await onSubmit([
      picks[0]!,
      picks[1]!,
      picks[2]!,
    ])
    if (success) setSubmitted(true)
  }

  return (
    <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold tracking-tight">
          Cast Your Vote
        </CardTitle>
        <CardDescription>
          Pick your top 3 worst e-commerce platforms to work with. Click a
          platform to assign it to the next open rank slot.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <PlatformRankPicker
          initialPicks={initialPicks}
          onChange={handleChange}
        />
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Rank your top 3. You can update your vote anytime.
        </p>
        <Button
          onClick={() => void handleSubmit()}
          disabled={!isComplete || isSubmitting}
          className="shrink-0"
        >
          {isSubmitting
            ? "Saving..."
            : hasExistingVote
              ? "Update Vote"
              : "Submit Vote"}
        </Button>
        {submitted && (
          <p className="text-xs text-primary sm:order-first sm:flex-1">
            Vote saved successfully.
          </p>
        )}
      </CardFooter>
    </Card>
  )
}
