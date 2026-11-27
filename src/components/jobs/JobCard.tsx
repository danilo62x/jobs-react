import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useJobsStore } from '@/stores/jobs'
import { candidateCount, companyById } from '@/data/query'
import { formatSalary, timeAgo } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'
import Logo from './Logo'
import { JobStatusPill } from './StatusPill'
import type { Job } from '@/data/types'

interface Props {
  job: Job
  /** public board (apply CTA) vs admin (candidate count + status). */
  variant?: 'public' | 'admin'
}

export default function JobCard({ job, variant = 'public' }: Props) {
  const { t, i18n } = useTranslation()
  const companies = useJobsStore((s) => s.companies)
  const candidates = useJobsStore((s) => s.candidates)
  const company = companyById(companies, job.companyId)

  return (
    <div className="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
      <div className="flex items-start gap-3">
        <Logo src={company?.logo} name={company?.name ?? '?'} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-heading">{job.title}</h3>
          <p className="mt-0.5 truncate text-xs text-muted">{company?.name ?? '—'}</p>
        </div>
        {variant === 'admin' && <JobStatusPill status={job.status} />}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge color="gray" icon="map-pin">{job.location}</Badge>
        <Badge color="gray">{t(`jobs.modes.${job.mode}`)}</Badge>
        <Badge color="gray">{t(`jobs.levels.${job.level}`)}</Badge>
        <Badge color="gray">{t(`jobs.regimes.${job.regime}`)}</Badge>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-muted">{job.description}</p>

      <p className="mt-4 text-sm font-semibold text-brand-600 dark:text-brand-400">
        {formatSalary(job.salaryFrom, job.salaryTo, i18n.language)}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-themed pt-4">
        {variant === 'public' ? (
          <>
            <span className="flex items-center gap-1 text-xs text-muted">
              <IconBase name="clock" size={13} />
              {timeAgo(job.postedAt, i18n.language)}
            </span>
            <Link
              to={`/vagas/${job.slug}`}
              className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-brand-600"
            >
              {t('jobs.viewJob')} <IconBase name="arrow-right" size={14} />
            </Link>
          </>
        ) : (
          <>
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <IconBase name="users" size={14} />
              {t('jobs.candidates', { count: candidateCount(candidates, job.id) })}
            </span>
            <Link
              to={`/app/vagas/${job.id}`}
              className="flex items-center gap-1.5 rounded-lg border border-themed px-3.5 py-2 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {t('ats.openPipeline')} <IconBase name="arrow-right" size={14} />
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
