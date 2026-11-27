import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useSearchStore } from '@/stores/search'
import { filterJobs, paginate } from '@/data/query'
import { JOB_LEVELS, JOB_MODES, JOB_REGIMES, JOB_AREAS } from '@/data/options'
import JobCard from '@/components/jobs/JobCard'
import FilterBar from '@/components/jobs/FilterBar'
import EmptyState from '@/components/ui/EmptyState'
import Pagination from '@/components/jobs/Pagination'

const PAGE_SIZE = 9

export default function JobsPage() {
  const { t } = useTranslation()
  usePageTitle(t('jobs.title'))
  const jobs = useJobsStore((s) => s.jobs)
  const [params] = useSearchParams()

  const search = useSearchStore()
  const setFilter = useSearchStore((s) => s.setFilter)
  const setMany = useSearchStore((s) => s.setMany)
  const reset = useSearchStore((s) => s.reset)

  const [page, setPage] = useState(1)

  // pick up ?empresa= from company cards
  useEffect(() => {
    const company = params.get('empresa')
    if (company) setMany({ companyId: Number(company) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const filtered = useMemo(
    () =>
      filterJobs(jobs, {
        openOnly: true,
        query: search.query,
        location: search.location,
        area: search.area,
        level: search.level,
        regime: search.regime,
        mode: search.mode,
        companyId: search.companyId,
      }),
    [jobs, search.query, search.location, search.area, search.level, search.regime, search.mode, search.companyId]
  )

  useEffect(() => setPage(1), [filtered.length])

  const pageItems = paginate(filtered, page, PAGE_SIZE)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-heading">{t('jobs.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('jobs.subtitle')}</p>
      </div>

      <FilterBar
        query={search.query}
        onQueryChange={(v) => setFilter('query', v)}
        queryPlaceholder={t('jobs.searchTitle')}
        secondary={{ value: search.location ?? '', placeholder: t('jobs.locationPlaceholder'), onChange: (v) => setFilter('location', v) }}
        selects={[
          { key: 'area', value: search.area ?? '', placeholder: t('jobs.filters.area'), options: JOB_AREAS.map((a) => ({ value: a, label: t(`areas.${a}`) })) },
          { key: 'level', value: search.level ?? '', placeholder: t('jobs.filters.level'), options: JOB_LEVELS.map((l) => ({ value: l, label: t(`jobs.levels.${l}`) })) },
          { key: 'regime', value: search.regime ?? '', placeholder: t('jobs.filters.regime'), options: JOB_REGIMES.map((r) => ({ value: r, label: t(`jobs.regimes.${r}`) })) },
          { key: 'mode', value: search.mode ?? '', placeholder: t('jobs.filters.mode'), options: JOB_MODES.map((m) => ({ value: m, label: t(`jobs.modes.${m}`) })) },
        ]}
        onSelectChange={(key, value) => setFilter(key as 'area', value)}
        onReset={reset}
      />

      <p className="mt-6 text-sm text-muted">{t('jobs.results', { count: filtered.length })}</p>

      {filtered.length === 0 ? (
        <EmptyState icon="briefcase" title={t('jobs.empty')} description={t('jobs.emptyDesc')} />
      ) : (
        <>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
          <div className="mt-8">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </>
      )}
    </div>
  )
}
