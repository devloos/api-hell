import { useEffect, useState } from "react"

import { PLATFORMS, RANK_LABELS, type Platform } from "@/constants/platforms"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Picks = [Platform | null, Platform | null, Platform | null]

type PlatformRankPickerProps = {
  initialPicks?: [string, string, string] | null
  onChange: (picks: Picks) => void
}

export function PlatformRankPicker({
  initialPicks,
  onChange,
}: PlatformRankPickerProps) {
  const [picks, setPicks] = useState<Picks>([null, null, null])

  useEffect(() => {
    if (initialPicks) {
      setPicks([
        initialPicks[0] as Platform,
        initialPicks[1] as Platform,
        initialPicks[2] as Platform,
      ])
    }
  }, [initialPicks])

  useEffect(() => {
    onChange(picks)
  }, [picks, onChange])

  const selected = new Set(picks.filter(Boolean))
  const nextSlotIndex = picks.findIndex((pick) => pick === null)

  function assignPlatform(platform: Platform) {
    if (selected.has(platform) || nextSlotIndex === -1) return
    setPicks((current) => {
      const updated = [...current] as Picks
      updated[nextSlotIndex] = platform
      return updated
    })
  }

  function clearSlot(index: number) {
    setPicks((current) => {
      const updated = [...current] as Picks
      updated[index] = null
      return updated
    })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {RANK_LABELS.map((label, index) => {
          const pick = picks[index]
          return (
            <button
              key={label}
              type="button"
              onClick={() => pick && clearSlot(index)}
              className={cn(
                "flex min-h-24 flex-col items-center justify-center rounded-lg border border-dashed p-4 text-center transition-colors",
                pick
                  ? "border-primary/50 bg-primary/5 hover:border-primary hover:bg-primary/10"
                  : "border-border bg-secondary/30 hover:border-muted-foreground/40"
              )}
            >
              <span className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </span>
              {pick ? (
                <span className="text-sm font-medium leading-snug text-foreground">
                  {pick}
                </span>
              ) : (
                <span className="text-sm text-muted-foreground">
                  Click a platform below
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {PLATFORMS.map((platform) => {
          const isSelected = selected.has(platform)
          return (
            <Button
              key={platform}
              type="button"
              variant={isSelected ? "secondary" : "outline"}
              size="sm"
              disabled={isSelected || nextSlotIndex === -1}
              onClick={() => assignPlatform(platform)}
              className={cn(
                "h-auto whitespace-normal px-3 py-2 text-left text-xs",
                !isSelected && "border-border/80 hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              {platform}
            </Button>
          )
        })}
      </div>

      {nextSlotIndex !== -1 && (
        <p className="text-xs text-muted-foreground">
          Selecting for{" "}
          <Badge variant="outline" className="border-primary/40 text-primary">
            {RANK_LABELS[nextSlotIndex]}
          </Badge>
        </p>
      )}
    </div>
  )
}
