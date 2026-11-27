import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { candidatesByStage } from '@/data/query'
import type { Candidate, StageId } from '@/data/types'
import StageColumn from './StageColumn'

interface Props {
  /** filter the board to a single job (ATS detail); omit for all candidates */
  jobId?: number | ''
  /** called when a candidate card is clicked (open detail modal/drawer) */
  onCardClick: (c: Candidate) => void
}

/**
 * Kanban board of candidates grouped by pipeline stage. Drag a card between
 * columns to move its stage; the move is committed to the jobs store.
 */
export default function PipelineBoard({ jobId = '', onCardClick }: Props) {
  const { t } = useTranslation()
  const candidates = useJobsStore((s) => s.candidates)
  const moveStage = useJobsStore((s) => s.moveStage)
  const notify = useUiStore((s) => s.notifySuccess)

  const [dragId, setDragId] = useState<number | null>(null)
  const [overStage, setOverStage] = useState<StageId | null>(null)

  const grouped = useMemo(() => candidatesByStage(candidates, jobId), [candidates, jobId])

  function handleDragStart(e: React.DragEvent, id: number) {
    setDragId(id)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(id))
  }
  function move(id: number, stage: StageId) {
    const cand = candidates.find((c) => c.id === id)
    if (cand && cand.stage !== stage) {
      moveStage(id, stage)
      notify(t('ats.moved', { stage: t(`stages.${getStage(stage).id}`) }))
    }
  }
  function handleDrop(stage: StageId) {
    if (dragId != null) move(dragId, stage)
    setDragId(null)
    setOverStage(null)
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {PIPELINE_STAGES.map((stage) => (
        <StageColumn
          key={stage.id}
          stage={stage}
          candidates={grouped[stage.id] ?? []}
          dragId={dragId}
          isOver={overStage === stage.id}
          onDragStart={handleDragStart}
          onDragEnd={() => {
            setDragId(null)
            setOverStage(null)
          }}
          onDragOver={(e) => {
            e.preventDefault()
            e.dataTransfer.dropEffect = 'move'
            if (overStage !== stage.id) setOverStage(stage.id)
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setOverStage(null)
          }}
          onDrop={handleDrop}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  )
}
