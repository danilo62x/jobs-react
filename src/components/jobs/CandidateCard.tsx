import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import ScoreBadge from './ScoreBadge'
import type { Candidate } from '@/data/types'

interface Props {
  candidate: Candidate
  onDragStart: (e: React.DragEvent, id: number) => void
  onDragEnd: () => void
  onClick?: () => void
  dragging?: boolean
}

/** Draggable Kanban card for a candidate inside a pipeline column. */
export default function CandidateCard({ candidate, onDragStart, onDragEnd, onClick, dragging }: Props) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, candidate.id)}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className={`surface-card cursor-grab rounded-xl border p-3 shadow-theme-xs transition active:cursor-grabbing hover:shadow-theme-md ${
        dragging ? 'opacity-40' : ''
      }`}
    >
      <div className="flex items-center gap-2.5">
        <Avatar src={candidate.avatar} name={candidate.name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-heading">{candidate.name}</p>
          <p className="truncate text-xs text-muted">{candidate.headline}</p>
        </div>
        <ScoreBadge score={candidate.score} />
      </div>

      {candidate.skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1 border-t border-themed pt-3">
          {candidate.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="inline-flex items-center rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
            >
              {s}
            </span>
          ))}
          {candidate.skills.length > 3 && (
            <span className="inline-flex items-center gap-0.5 text-[11px] text-muted">
              <IconBase name="plus" size={10} strokeWidth={2.5} />
              {candidate.skills.length - 3}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
