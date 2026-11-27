import { useTranslation } from 'react-i18next'
import CandidateCard from './CandidateCard'
import type { Candidate, Stage, StageId } from '@/data/types'

interface Props {
  stage: Stage
  candidates: Candidate[]
  dragId: number | null
  isOver: boolean
  onDragStart: (e: React.DragEvent, id: number) => void
  onDragEnd: () => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: (e: React.DragEvent) => void
  onDrop: (stage: StageId) => void
  onCardClick: (c: Candidate) => void
}

/** A single Kanban column for one pipeline stage. */
export default function StageColumn({
  stage,
  candidates,
  dragId,
  isOver,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDragLeave,
  onDrop,
  onCardClick,
}: Props) {
  const { t } = useTranslation()

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={() => onDrop(stage.id)}
      className={`flex w-72 shrink-0 flex-col rounded-2xl border p-3 transition ${
        isOver ? 'border-brand-400 bg-brand-50/60 dark:bg-brand-500/10' : 'border-themed bg-card-bg surface-card'
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
          <span className="text-sm font-semibold text-heading">{t(`stages.${stage.id}`)}</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">
            {candidates.length}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto no-scrollbar" style={{ minHeight: 80 }}>
        {candidates.map((cand) => (
          <CandidateCard
            key={cand.id}
            candidate={cand}
            dragging={dragId === cand.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onClick={() => onCardClick(cand)}
          />
        ))}
        {candidates.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-themed py-6 text-xs text-muted">
            {t('ats.dropHere')}
          </div>
        )}
      </div>
    </div>
  )
}
