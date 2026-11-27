import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import {
  applicationsSeries,
  computeMetrics,
  funnel,
  jobTitle,
  candidatesToAdvance,
  recentJobs,
} from '@/data/query'
import { getStage, STAGES } from '@/data/stages'
import { timeAgo } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import KpiCard from '@/components/ui/KpiCard'
import ApexChart from '@/components/ui/ApexChart'
import FunnelChart from '@/components/jobs/FunnelChart'
import Avatar from '@/components/ui/Avatar'
import ScoreBadge from '@/components/jobs/ScoreBadge'
import IconBase from '@/components/ui/IconBase'
import { JobStatusPill } from '@/components/jobs/StatusPill'

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const jobs = useJobsStore((s) => s.jobs)
  const candidates = useJobsStore((s) => s.candidates)
  const moveStage = useJobsStore((s) => s.moveStage)

  const metrics = useMemo(() => computeMetrics(jobs, candidates), [jobs, candidates])
  const series = useMemo(() => applicationsSeries(), [])
  const funnelData = useMemo(() => funnel(candidates), [candidates])
  const recent = useMemo(() => recentJobs(jobs, 5), [jobs])
  const advance = useMemo(() => candidatesToAdvance(candidates, 5), [candidates])

  const areaOptions: ApexOptions = {
    chart: { type: 'area', stacked: false },
    xaxis: { categories: series.categories },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    stroke: { curve: 'smooth', width: 2 },
  }
  const areaSeries = [
    { name: t('dashboard.applicationsChart'), data: series.applications },
    { name: t('dashboard.kpis.hires'), data: series.hires },
  ]

  /** advance to the next pipeline stage in order */
  function advanceCandidate(id: number, current: typeof STAGES[number]['id']) {
    const idx = STAGES.findIndex((s) => s.id === current)
    const next = STAGES[Math.min(idx + 1, STAGES.length - 1)]
    moveStage(id, next.id)
  }

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.subtitle')} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title={t('dashboard.kpis.openJobs')} value={metrics.openJobs} icon="briefcase" accent="brand" trend="up" trendValue="+12%" />
        <KpiCard title={t('dashboard.kpis.candidates')} value={metrics.candidates} icon="users" accent="info" trend="up" trendValue="+8%" />
        <KpiCard title={t('dashboard.kpis.hires')} value={metrics.hires} icon="award" accent="success" trend="up" trendValue="+2" />
        <KpiCard title={t('dashboard.kpis.avgTime')} value={t('dashboard.kpis.days', { count: metrics.avgTimeToHire })} icon="clock" accent="warning" trend="down" trendValue="-3d" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold text-heading">{t('dashboard.applicationsChart')}</h3>
          <ApexChart type="area" series={areaSeries} options={areaOptions} height={300} />
        </div>
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="mb-4 text-base font-semibold text-heading">{t('dashboard.funnelChart')}</h3>
          <FunnelChart data={funnelData} height={300} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent jobs */}
        <div className="surface-card rounded-2xl border p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-heading">{t('dashboard.recentJobs')}</h3>
            <Link to="/app/vagas" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              {t('common.viewAll')}
            </Link>
          </div>
          <ul className="divide-y divide-themed">
            {recent.map((j) => (
              <li key={j.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <Link to={`/app/vagas/${j.id}`} className="truncate text-sm font-medium text-heading hover:text-brand-600">
                    {j.title}
                  </Link>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <IconBase name="clock" size={12} /> {timeAgo(j.postedAt, i18n.language)}
                  </p>
                </div>
                <JobStatusPill status={j.status} />
              </li>
            ))}
          </ul>
        </div>

        {/* Candidates to advance */}
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="mb-4 text-base font-semibold text-heading">{t('dashboard.toAdvance')}</h3>
          {advance.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">{t('dashboard.noToAdvance')}</p>
          ) : (
            <ul className="divide-y divide-themed">
              {advance.map((c) => (
                <li key={c.id} className="flex items-center gap-3 py-3">
                  <Avatar src={c.avatar} name={c.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-heading">{c.name}</p>
                    <p className="truncate text-xs text-muted">{jobTitle(jobs, c.jobId)} · {t(`stages.${getStage(c.stage).id}`)}</p>
                  </div>
                  <ScoreBadge score={c.score} />
                  <button
                    type="button"
                    onClick={() => advanceCandidate(c.id, c.stage)}
                    className="flex items-center gap-1 rounded-lg border border-themed px-2.5 py-1.5 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    {t('dashboard.advance')} <IconBase name="arrow-right" size={13} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}
