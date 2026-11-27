import { useTranslation } from 'react-i18next'
import Badge from '@/components/ui/Badge'
import { getStage } from '@/data/stages'
import type { JobStatus, StageId } from '@/data/types'

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray'

const JOB_COLOR: Record<JobStatus, Color> = {
  aberta: 'success',
  pausada: 'warning',
  encerrada: 'gray',
}

const STAGE_COLOR: Record<StageId, Color> = {
  inscrito: 'brand',
  triagem: 'brand',
  entrevista: 'brand',
  teste: 'warning',
  proposta: 'brand',
  contratado: 'success',
  reprovado: 'error',
}

/** Pill for a job's publication status (aberta / pausada / encerrada). */
export function JobStatusPill({ status }: { status: JobStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={JOB_COLOR[status]} dot>
      {t(`jobs.statuses.${status}`)}
    </Badge>
  )
}

/** Pill for an application's pipeline stage. */
export function StageStatusPill({ stage }: { stage: StageId }) {
  const { t } = useTranslation()
  const s = getStage(stage)
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.color }} />
      {t(`stages.${stage}`)}
    </span>
  )
}

export { STAGE_COLOR }
