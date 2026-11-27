interface Props {
  /** 0–100 recruiter score */
  score: number
  size?: 'sm' | 'md'
}

function tone(score: number) {
  if (score >= 80) return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (score >= 60) return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

/** Compact recruiter-score chip used on candidate cards and tables. */
export default function ScoreBadge({ score, size = 'sm' }: Props) {
  const dims = size === 'md' ? 'h-9 px-3 text-sm' : 'h-6 px-2 text-xs'
  return (
    <span className={`inline-flex items-center justify-center gap-1 rounded-full font-semibold ${dims} ${tone(score)}`}>
      {score}
    </span>
  )
}
