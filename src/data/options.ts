import type { JobLevel, JobMode, JobRegime, JobStatus } from './types'

/** Canonical option lists for filters and forms (labels come from i18n). */
export const JOB_LEVELS: JobLevel[] = ['junior', 'pleno', 'senior']
export const JOB_REGIMES: JobRegime[] = ['clt', 'pj', 'estagio']
export const JOB_MODES: JobMode[] = ['presencial', 'hibrido', 'remoto']
export const JOB_STATUSES: JobStatus[] = ['aberta', 'pausada', 'encerrada']

export const JOB_AREAS = [
  'engenharia',
  'design',
  'dados',
  'marketing',
  'produto',
  'rh',
  'vendas',
  'financeiro',
  'saude',
  'operacoes',
  'educacao',
] as const
