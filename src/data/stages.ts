import type { Stage, StageId } from './types'

/** ATS pipeline stages, in order. `contratado` and `reprovado` are terminal. */
export const STAGES: Stage[] = [
  { id: 'inscrito', nameKey: 'inscrito', color: '#7592ff' },
  { id: 'triagem', nameKey: 'triagem', color: '#465fff' },
  { id: 'entrevista', nameKey: 'entrevista', color: '#0ba5ec' },
  { id: 'teste', nameKey: 'teste', color: '#f79009' },
  { id: 'proposta', nameKey: 'proposta', color: '#9b8afb' },
  { id: 'contratado', nameKey: 'contratado', color: '#12b76a' },
  { id: 'reprovado', nameKey: 'reprovado', color: '#f04438' },
]

/** Stages shown as Kanban columns (terminal stages stay visible to drop into). */
export const PIPELINE_STAGES: Stage[] = STAGES

/** Stages that count toward the active conversion funnel (excludes reprovado). */
export const FUNNEL_STAGES: Stage[] = STAGES.filter((s) => s.id !== 'reprovado')

export function getStage(id: StageId): Stage {
  return STAGES.find((s) => s.id === id) ?? STAGES[0]
}
