import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import IconBase from '@/components/ui/IconBase'
import EmptyState from '@/components/ui/EmptyState'
import CompanyCard from '@/components/jobs/CompanyCard'

export default function CompaniesPage() {
  const { t } = useTranslation()
  usePageTitle(t('companies.title'))
  const companies = useJobsStore((s) => s.companies)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return companies
    return companies.filter((c) => c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q))
  }, [companies, query])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-heading">{t('companies.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('companies.subtitle')}</p>
      </div>

      <div className="relative max-w-md">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <IconBase name="search" size={16} />
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('common.search')}
          className="focus-ring h-11 w-full rounded-lg border border-themed bg-card-bg py-2 pl-9 pr-3 text-sm text-body surface-card"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="building" title={t('companies.empty')} />
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      )}
    </div>
  )
}
