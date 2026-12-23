'use client'

import { useMemo, useState } from "react"
import { Bar, BarChart, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import { format, parseISO, compareAsc } from "date-fns"

import { ChartHeader } from "./ChartHeader"

import { ChartPagination } from "./ChartPagination"

import { CHART_CONFIG, PAGE_SIZE } from "./config"

import { DailyMealChartProps, Metric } from "./types"
import { NutritionTooltip } from "@/app/components/daily-meal-chart/NutritionToolTip"

export function DailyMealChart({ sortedMeals, CAL_LIMIT, PRO_LIMIT }: DailyMealChartProps) {
  const [page, setPage] = useState(0)
  const [metric, setMetric] = useState<Metric>("calorie")

  const sortedData = useMemo(() => {
    return [...(sortedMeals || [])].sort(
      (a, b) =>
        compareAsc(parseISO(a.date), parseISO(b.date))
    )
  }, [sortedMeals])

  const totalPages = Math.max(1, Math.ceil(sortedData.length / PAGE_SIZE))

  const endIndex = sortedData.length - page * PAGE_SIZE

  const startIndex = Math.max(0, endIndex - PAGE_SIZE)

  const pageData = sortedData.slice(startIndex, endIndex)

  const isFirst = startIndex === 0
  const isLast = page === 0

  const current = {
    ...CHART_CONFIG[metric],

    target:
      metric === "calorie"
        ? CAL_LIMIT
        : PRO_LIMIT,
  }

  const summaries = (["calorie", "protein"] as const).map((key) => {
    const { label, unit, barColor, dataKey } = CHART_CONFIG[key]
    const target = key === "calorie" ? CAL_LIMIT : PRO_LIMIT
    const total = pageData.reduce((sum, item) => sum + item[dataKey], 0)
    const average = pageData.length > 0 ? Math.round(total / pageData.length) : 0
    const percentage = target > 0 ? Math.round((average / target) * 100) : 0

    return { key, label, unit, barColor, average, percentage }
  })

  const maxValue = Math.max(current.target, ...pageData.map((item) => item[current.dataKey]),0)

  const handlePrevious = () => {
    setPage((prev) =>
      Math.min(totalPages - 1,prev + 1))
  }

  const handleNext = () => {
    setPage((prev) => Math.max(0, prev - 1))
  }

  return (
    <section className="w-full rounded-card bg-card p-5 shadow-card lg:p-6">
      <h2 className="text-[17px] font-bold">하루 평균</h2>
      {pageData.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {format(parseISO(pageData[0].date), "M월 d일")} ~ {format(parseISO(pageData[pageData.length - 1].date), "M월 d일")}
        </p>
      )}

      <ChartHeader
        metric={metric}
        summaries={summaries}
        onMetricChange={setMetric}
      />

      {pageData.length > 0 && (
        <p className="mt-5 flex items-center justify-end gap-2 text-sm text-muted-foreground">
          <span className="w-5 border-t-2 border-dashed border-muted-foreground" />
          목표 {current.target.toLocaleString()}{current.unit}
        </p>
      )}

      {pageData.length > 0 ? (
        <div className="h-[240px] w-full">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={pageData}
              margin={{
                top: 24,
                right: 0,
                left: 0,
                bottom: 0,
              }}
            >
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 13,
                }}
                tickFormatter={(value) =>
                  format(parseISO(value),"M.d")
                }
                dy={8}
              />

              <YAxis
                hide
                domain={[
                  0,
                  Math.ceil(maxValue * 1.2),
                ]}
              />

              <Tooltip
                cursor={{
                  fill: "var(--border)",
                  opacity: 0.35,
                }}
                content={
                  <NutritionTooltip unit={current.unit} />
                }
              />

              <ReferenceLine
                y={current.target}
                stroke="var(--muted-foreground)"
                strokeDasharray="6 4"
                strokeWidth={1.5}
              />

              <Bar
                dataKey={current.dataKey}
                name={current.label}
                fill={current.barColor}
                radius={[8, 8, 0, 0]}
                maxBarSize={28}
              >
                <LabelList
                  dataKey={current.dataKey}
                  position="top"
                  fill="var(--foreground)"
                  stroke="var(--card)"
                  strokeWidth={4}
                  paintOrder="stroke"
                  fontSize={13}
                  fontWeight={700}
                  formatter={(value) => Number(value).toLocaleString()}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-[240px] items-center justify-center">
          <p className="text-muted-foreground">
            표시할 식단 기록이 없습니다.
          </p>
        </div>
      )}

      {sortedData.length > PAGE_SIZE && (
        <ChartPagination
          page={page}
          totalPages={totalPages}
          isFirst={isFirst}
          isLast={isLast}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </section>
  )
}