import { useCallback, useEffect, useState } from "react"

import type { Platform } from "@/constants/platforms"
import { supabase, type MyVote, type VoteRow } from "@/lib/supabase"

export function useVotes(userId: string) {
  const [votes, setVotes] = useState<VoteRow[]>([])
  const [myVote, setMyVote] = useState<MyVote | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchVotes = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("votes")
      .select("*")
      .order("updated_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      return
    }

    setVotes(data ?? [])
    setError(null)
  }, [])

  const fetchMyVote = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("votes")
      .select("choice_1, choice_2, choice_3")
      .eq("user_id", userId)
      .maybeSingle()

    if (fetchError) {
      setError(fetchError.message)
      return
    }

    setMyVote(data)
  }, [userId])

  useEffect(() => {
    let isMounted = true

    async function load() {
      setIsLoading(true)
      await Promise.all([fetchVotes(), fetchMyVote()])
      if (isMounted) setIsLoading(false)
    }

    void load()

    const channel = supabase
      .channel("votes-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "votes" },
        () => {
          void fetchVotes()
          void fetchMyVote()
        }
      )
      .subscribe()

    return () => {
      isMounted = false
      void supabase.removeChannel(channel)
    }
  }, [fetchVotes, fetchMyVote])

  const submitVote = useCallback(
    async (picks: [Platform, Platform, Platform]) => {
      setIsSubmitting(true)
      setError(null)

      const { error: submitError } = await supabase.from("votes").upsert(
        {
          user_id: userId,
          choice_1: picks[0],
          choice_2: picks[1],
          choice_3: picks[2],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      )

      setIsSubmitting(false)

      if (submitError) {
        setError(submitError.message)
        return false
      }

      await Promise.all([fetchVotes(), fetchMyVote()])
      return true
    },
    [userId, fetchVotes, fetchMyVote]
  )

  return {
    votes,
    myVote,
    isLoading,
    isSubmitting,
    error,
    submitVote,
  }
}
