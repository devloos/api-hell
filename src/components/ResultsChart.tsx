import { Bar, BarChart, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { ChartDatum } from "@/lib/borda"

const chartConfig = {
  score: {
    label: "Borda Score",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

type ResultsChartProps = {
  data: ChartDatum[]
  totalVotes: number
}

export function ResultsChart({ data, totalVotes }: ResultsChartProps) {
  const chartHeight = Math.max(data.length * 44, 120)

  return (
    <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold tracking-tight">
          Top 10 Worst Platforms
        </CardTitle>
        <CardDescription>
          Ranked by weighted Borda count (#1 = 3 pts, #2 = 2 pts, #3 = 1 pt)
          {totalVotes > 0 && (
            <span className="text-primary"> · {totalVotes} vote{totalVotes !== 1 ? "s" : ""}</span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
            No votes yet. Be the first to rank your worst three.
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto w-full"
            style={{ height: chartHeight }}
          >
            <BarChart
              data={data}
              layout="vertical"
              margin={{ left: 4, right: 16, top: 4, bottom: 4 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="platform"
                width={200}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12 }}
              />
              <ChartTooltip
                cursor={{ fill: "hsl(217 20% 14% / 0.5)" }}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="score"
                fill="var(--color-score)"
                radius={[0, 4, 4, 0]}
                maxBarSize={28}
              />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
