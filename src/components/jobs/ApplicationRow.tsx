import { useTranslation } from 'react-i18next'
import { useJobsStore } from '@/stores/jobs'
import { jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import ScoreBadge from './ScoreBadge'
import { StageStatusPill } from './StatusPill'
import type { Candidate } from '@/data/types'

interface Props {
  candidate: Candidate
  onClick?: () => void
}

/** A candidate row for list/table views, with stage pill + score. */
export default function ApplicationRow({ candidate, onClick }: Props) {
  const { t, i18n } = useTranslation()
  const jobs = useJobsStore((s) => s.jobs)

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-themed bg-card-bg p-3 text-left transition surface-card hover:shadow-theme-md"
    >
      <Avatar src={candidate.avatar} name={candidate.name} size="md" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-heading">{candidate.name}</p>
        <p className="truncate text-xs text-muted">{jobTitle(jobs, candidate.jobId)}</p>
      </div>
      <span className="hidden text-xs text-muted sm:block">{formatDate(candidate.appliedAt, i18n.language)}</span>
      <StageStatusPill stage={candidate.stage} />
      <ScoreBadge score={candidate.score} />
    </button>
  )
}
