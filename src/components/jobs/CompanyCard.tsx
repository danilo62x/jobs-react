import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useJobsStore } from '@/stores/jobs'
import { openJobsCount } from '@/data/query'
import IconBase from '@/components/ui/IconBase'
import Logo from './Logo'
import type { Company } from '@/data/types'

export default function CompanyCard({ company }: { company: Company }) {
  const { t } = useTranslation()
  const jobs = useJobsStore((s) => s.jobs)
  const openCount = openJobsCount(jobs, company.id)

  return (
    <div className="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
      <div className="flex items-center gap-3">
        <Logo src={company.logo} name={company.name} size="md" />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-heading">{company.name}</h3>
          <p className="truncate text-xs text-muted">{company.industry}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-muted">{company.about}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-1">
          <IconBase name="map-pin" size={13} /> {company.location}
        </span>
        <span className="flex items-center gap-1">
          <IconBase name="users" size={13} /> {t(`companies.sizes.${company.size}`)}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-themed pt-4">
        <span className="text-xs font-medium text-brand-600 dark:text-brand-400">
          {t('companies.openJobs', { count: openCount })}
        </span>
        <Link
          to={`/vagas?empresa=${company.id}`}
          className="flex items-center gap-1.5 text-xs font-medium text-body transition hover:text-brand-600"
        >
          {t('companies.viewJobs')} <IconBase name="arrow-right" size={14} />
        </Link>
      </div>
    </div>
  )
}
