interface AiRecommendProgressBarProps {
  percent: number
  type: 'calorie' | 'protein'
}

export default function AiRecommendProgressBar({percent,type}: AiRecommendProgressBarProps) {
  const safePercent = Math.min(Math.max(percent, 0), 100)

  const barStyle = {
    calorie: 'bg-primary',
    protein: 'bg-protein'
  }

  return (
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${barStyle[type]}`}
        style={{ width: `${safePercent}%` }}
      />
    </div>
  )
}