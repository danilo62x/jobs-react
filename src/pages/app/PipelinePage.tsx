import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { companyName, candidateCount } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { Candidate } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import PipelineBoard from '@/components/jobs/PipelineBoard'
import ModalBase from '@/components/ui/ModalBase'
import EmptyState from '@/components/ui/EmptyState'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import ScoreBadge from '@/components/jobs/ScoreBadge'
import SkillTag from '@/components/jobs/SkillTag'
import IconBase from '@/components/ui/IconBase'

export default function PipelinePage() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const jobId = Number(id)
  const jobs = useJobsStore((s) => s.jobs)
  const companies = useJobsStore((s) => s.companies)
  const candidates = useJobsStore((s) => s.candidates)
  const moveStage = useJobsStore((s) => s.moveStage)
  const notify = useUiStore((s) => s.notifySuccess)

  const job = jobs.find((j) => j.id === jobId)
  usePageTitle(job ? job.title : t('ats.title'))

  const [active, setActive] = useState<Candidate | null>(null)

  if (!job) {
    return (
      <EmptyState
        icon="briefcase"
        title={t('jobs.empty')}
        action={
          <Link to="/app/vagas" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {t('ats.backToJobs')}
          </Link>
        }
      />
    )
  }

  function move(id: number, stage: Candidate['stage']) {
    moveStage(id, stage)
    notify(t('ats.moved', { stage: t(`stages.${getStage(stage).id}`) }))
  }

  return (
    <>
      <PageHeader
        title={job.title}
        subtitle={`${companyName(companies, job.companyId)} · ${t('jobs.candidates', { count: candidateCount(candidates, job.id) })}`}
        crumbs={[
          { label: t('appNav.jobs'), href: '/app/vagas' },
          { label: job.title },
        ]}
      />

      <PipelineBoard jobId={jobId} onCardClick={(c) => setActive(c)} />

      <ModalBase open={active !== null} onClose={() => setActive(null)} title={t('ats.candidate.title')} size="md">
        {active && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Avatar src={active.avatar} name={active.name} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold text-heading">{active.name}</p>
                <p className="text-sm text-muted">{active.headline}</p>
              </div>
              <ScoreBadge score={active.score} size="md" />
            </div>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div><dt className="text-xs text-muted">{t('ats.candidate.contact')}</dt><dd className="font-medium text-heading">{active.email}</dd></div>
              <div><dt className="text-xs text-muted">{t('ats.candidate.location')}</dt><dd className="font-medium text-heading">{active.location}</dd></div>
              <div><dt className="text-xs text-muted">{t('ats.candidate.source')}</dt><dd className="font-medium text-heading">{active.source}</dd></div>
              <div><dt className="text-xs text-muted">{t('ats.candidate.appliedAt')}</dt><dd className="font-medium text-heading">{formatDate(active.appliedAt, i18n.language)}</dd></div>
            </dl>

            {active.skills.length > 0 && (
              <div>
                <p className="mb-2 text-xs text-muted">{t('ats.candidate.skills')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {active.skills.map((s) => (
                    <SkillTag key={s} label={s} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs text-muted">{t('ats.candidate.resume')}</p>
              <p className="mt-1 rounded-lg border border-themed p-3 text-sm text-body">{active.resume}</p>
            </div>

            <div>
              <p className="mb-2 text-xs text-muted">{t('ats.moveTo')}</p>
              <div className="flex flex-wrap gap-2">
                {PIPELINE_STAGES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.id === active.stage}
                    onClick={() => {
                      move(active.id, s.id)
                      setActive({ ...active, stage: s.id })
                    }}
                    className="disabled:opacity-40"
                  >
                    <Badge color={s.id === active.stage ? 'brand' : 'gray'} dot>
                      {t(`stages.${s.id}`)}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <Link
              to="/app/vagas"
              className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              <IconBase name="arrow-right" size={14} className="rotate-180" /> {t('ats.backToJobs')}
            </Link>
          </div>
        )}
      </ModalBase>
    </>
  )
}
