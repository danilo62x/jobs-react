import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { allSkills, filterCandidates, jobTitle } from '@/data/query'
import { STAGES, getStage } from '@/data/stages'
import { formatDate } from '@/lib/format'
import type { Candidate } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import FilterBar from '@/components/jobs/FilterBar'
import EmptyState from '@/components/ui/EmptyState'
import Drawer from '@/components/ui/Drawer'
import Avatar from '@/components/ui/Avatar'
import ScoreBadge from '@/components/jobs/ScoreBadge'
import SkillTag from '@/components/jobs/SkillTag'
import { StageStatusPill } from '@/components/jobs/StatusPill'
import IconBase from '@/components/ui/IconBase'

export default function CandidatesPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('candidates.title'))
  const jobs = useJobsStore((s) => s.jobs)
  const candidates = useJobsStore((s) => s.candidates)

  const [query, setQuery] = useState('')
  const [jobFilter, setJobFilter] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [skillFilter, setSkillFilter] = useState('')
  const [active, setActive] = useState<Candidate | null>(null)

  const skills = useMemo(() => allSkills(candidates), [candidates])
  const filtered = useMemo(
    () =>
      filterCandidates(candidates, {
        query,
        jobId: jobFilter ? Number(jobFilter) : '',
        stage: stageFilter,
        skill: skillFilter,
      }),
    [candidates, query, jobFilter, stageFilter, skillFilter]
  )

  function onSelectChange(key: string, value: string) {
    if (key === 'job') setJobFilter(value)
    else if (key === 'stage') setStageFilter(value)
    else if (key === 'skill') setSkillFilter(value)
  }
  function reset() {
    setQuery('')
    setJobFilter('')
    setStageFilter('')
    setSkillFilter('')
  }

  return (
    <>
      <PageHeader title={t('candidates.title')} subtitle={t('candidates.subtitle')} />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        queryPlaceholder={t('candidates.searchPlaceholder')}
        selects={[
          { key: 'job', value: jobFilter, placeholder: t('candidates.filters.job'), options: jobs.map((j) => ({ value: String(j.id), label: j.title })) },
          { key: 'stage', value: stageFilter, placeholder: t('candidates.filters.stage'), options: STAGES.map((s) => ({ value: s.id, label: t(`stages.${s.id}`) })) },
          { key: 'skill', value: skillFilter, placeholder: t('candidates.filters.skill'), options: skills.map((s) => ({ value: s, label: s })) },
        ]}
        onSelectChange={onSelectChange}
        onReset={reset}
      />

      <div className="surface-card mt-6 overflow-hidden rounded-2xl border">
        {filtered.length === 0 ? (
          <EmptyState icon="users" title={t('candidates.empty')} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-themed text-muted">
                  <th className="px-5 py-3 font-medium">{t('candidates.columns.name')}</th>
                  <th className="px-5 py-3 font-medium">{t('candidates.columns.job')}</th>
                  <th className="px-5 py-3 font-medium">{t('candidates.columns.stage')}</th>
                  <th className="px-5 py-3 font-medium">{t('candidates.columns.score')}</th>
                  <th className="px-5 py-3 font-medium">{t('candidates.columns.applied')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setActive(c)}
                    className="cursor-pointer border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar src={c.avatar} name={c.name} size="sm" />
                        <div>
                          <p className="font-medium text-heading">{c.name}</p>
                          <p className="text-xs text-muted">{c.headline}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-body">{jobTitle(jobs, c.jobId)}</td>
                    <td className="px-5 py-3"><StageStatusPill stage={c.stage} /></td>
                    <td className="px-5 py-3"><ScoreBadge score={c.score} /></td>
                    <td className="px-5 py-3 text-muted">{formatDate(c.appliedAt, i18n.language)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Drawer open={active !== null} onClose={() => setActive(null)} title={t('candidates.detail')}>
        {active && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Avatar src={active.avatar} name={active.name} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold text-heading">{active.name}</p>
                <p className="text-sm text-muted">{active.headline}</p>
              </div>
              <ScoreBadge score={active.score} size="md" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-body"><IconBase name="briefcase" size={15} className="text-muted" /> {jobTitle(jobs, active.jobId)}</div>
              <div className="flex items-center gap-2 text-body"><IconBase name="mail" size={15} className="text-muted" /> {active.email}</div>
              <div className="flex items-center gap-2 text-body"><IconBase name="phone" size={15} className="text-muted" /> {active.phone}</div>
              <div className="flex items-center gap-2 text-body"><IconBase name="map-pin" size={15} className="text-muted" /> {active.location}</div>
              <div className="flex items-center gap-2 text-body"><StageStatusPill stage={active.stage} /> <span className="text-muted">· {getStage(active.stage).nameKey}</span></div>
            </div>

            {active.skills.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium text-muted">{t('ats.candidate.skills')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {active.skills.map((s) => (
                    <SkillTag key={s} label={s} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="mb-1 text-xs font-medium text-muted">{t('ats.candidate.resume')}</p>
              <p className="rounded-lg border border-themed p-3 text-sm text-body">{active.resume}</p>
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}
