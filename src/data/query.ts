import type { Candidate, Company, Job, StageId } from './types'
import { FUNNEL_STAGES, STAGES } from './stages'
import { AVG_TIME_TO_HIRE, DASHBOARD_SERIES } from './mock'

// ---- Generic helpers ----------------------------------------------------

/** Client-side pagination helper. */
export function paginate<T>(list: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return list.slice(start, start + pageSize)
}

export function companyById(companies: Company[], id: number): Company | undefined {
  return companies.find((c) => c.id === id)
}

export function companyName(companies: Company[], id: number): string {
  return companies.find((c) => c.id === id)?.name ?? '—'
}

export function jobTitle(jobs: Job[], id: number): string {
  return jobs.find((j) => j.id === id)?.title ?? '—'
}

export function jobById(jobs: Job[], id: number): Job | undefined {
  return jobs.find((j) => j.id === id)
}

// ---- Jobs: public search + filters --------------------------------------

export interface JobFilters {
  /** free-text query (title / description / location) */
  query?: string
  /** location text query */
  location?: string
  area?: string
  level?: string
  regime?: string
  mode?: string
  status?: string
  companyId?: number | ''
  /** only show open jobs (public board) */
  openOnly?: boolean
}

export function filterJobs(list: Job[], f: JobFilters): Job[] {
  let out = list
  if (f.openOnly) out = out.filter((j) => j.status === 'aberta')
  if (f.query) {
    const q = f.query.trim().toLowerCase()
    out = out.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
    )
  }
  if (f.location) {
    const l = f.location.trim().toLowerCase()
    out = out.filter((j) => j.location.toLowerCase().includes(l))
  }
  if (f.area) out = out.filter((j) => j.area === f.area)
  if (f.level) out = out.filter((j) => j.level === f.level)
  if (f.regime) out = out.filter((j) => j.regime === f.regime)
  if (f.mode) out = out.filter((j) => j.mode === f.mode)
  if (f.status) out = out.filter((j) => j.status === f.status)
  if (f.companyId) out = out.filter((j) => j.companyId === Number(f.companyId))
  return out
}

export function jobsByCompany(jobs: Job[], companyId: number): Job[] {
  return jobs.filter((j) => j.companyId === companyId)
}

export function openJobsCount(jobs: Job[], companyId?: number): number {
  return jobs.filter((j) => j.status === 'aberta' && (companyId == null || j.companyId === companyId)).length
}

/** Distinct functional areas present in the job list (for filters / home). */
export function jobAreas(jobs: Job[]): { area: string; count: number }[] {
  const map = new Map<string, number>()
  for (const j of jobs) map.set(j.area, (map.get(j.area) ?? 0) + 1)
  return [...map.entries()].map(([area, count]) => ({ area, count })).sort((a, b) => b.count - a.count)
}

// ---- Candidates / ATS ---------------------------------------------------

export function candidateCount(candidates: Candidate[], jobId: number): number {
  return candidates.filter((c) => c.jobId === jobId).length
}

/** Candidates grouped by stage id, preserving stage order. Optionally filter by job. */
export function candidatesByStage(list: Candidate[], jobId?: number | ''): Record<StageId, Candidate[]> {
  const out = {} as Record<StageId, Candidate[]>
  for (const s of STAGES) out[s.id] = []
  for (const c of list) {
    if (jobId && c.jobId !== Number(jobId)) continue
    ;(out[c.stage] ??= []).push(c)
  }
  return out
}

export interface CandidateFilters {
  query?: string
  jobId?: number | ''
  stage?: string
  skill?: string
}

export function filterCandidates(list: Candidate[], f: CandidateFilters): Candidate[] {
  let out = list
  if (f.query) {
    const q = f.query.trim().toLowerCase()
    out = out.filter(
      (c) => c.name.toLowerCase().includes(q) || c.headline.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    )
  }
  if (f.jobId) out = out.filter((c) => c.jobId === Number(f.jobId))
  if (f.stage) out = out.filter((c) => c.stage === f.stage)
  if (f.skill) out = out.filter((c) => c.skills.some((s) => s.toLowerCase() === f.skill!.toLowerCase()))
  return out
}

/** Distinct skills across candidates (for the skills filter). */
export function allSkills(candidates: Candidate[]): string[] {
  const set = new Set<string>()
  for (const c of candidates) for (const s of c.skills) set.add(s)
  return [...set].sort((a, b) => a.localeCompare(b))
}

// ---- Dashboard metrics --------------------------------------------------

export interface JobsMetrics {
  openJobs: number
  candidates: number
  hires: number
  avgTimeToHire: number
}

export function computeMetrics(jobs: Job[], candidates: Candidate[]): JobsMetrics {
  return {
    openJobs: jobs.filter((j) => j.status === 'aberta').length,
    candidates: candidates.length,
    hires: candidates.filter((c) => c.stage === 'contratado').length,
    avgTimeToHire: AVG_TIME_TO_HIRE,
  }
}

/** Conversion funnel: candidate count by stage, in funnel order (no reprovado). */
export function funnel(candidates: Candidate[]): { stage: StageId; nameKey: string; count: number }[] {
  return FUNNEL_STAGES.map((s) => ({
    stage: s.id,
    nameKey: s.nameKey,
    count: candidates.filter((c) => c.stage === s.id).length,
  }))
}

/** Candidates per job, for the bar chart (top N by candidate count). */
export function candidatesByJob(jobs: Job[], candidates: Candidate[], limit = 6) {
  return jobs
    .map((j) => ({ job: j, count: candidateCount(candidates, j.id) }))
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
}

/** Applications + hires over the dashboard period. */
export function applicationsSeries() {
  return {
    categories: DASHBOARD_SERIES.categories,
    applications: DASHBOARD_SERIES.applications,
    hires: DASHBOARD_SERIES.hires,
  }
}

/** Candidate distribution by functional area (donut), via their applied job. */
export function candidatesByArea(jobs: Job[], candidates: Candidate[]) {
  const map = new Map<string, number>()
  for (const c of candidates) {
    const job = jobs.find((j) => j.id === c.jobId)
    if (!job) continue
    map.set(job.area, (map.get(job.area) ?? 0) + 1)
  }
  return [...map.entries()].map(([area, count]) => ({ area, count })).sort((a, b) => b.count - a.count)
}

/** Candidates in non-terminal stages worth advancing, highest score first. */
export function candidatesToAdvance(candidates: Candidate[], limit = 5): Candidate[] {
  const active: StageId[] = ['triagem', 'entrevista', 'teste', 'proposta']
  return candidates
    .filter((c) => active.includes(c.stage))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

/** Most recently posted jobs. */
export function recentJobs(jobs: Job[], limit = 5): Job[] {
  return [...jobs].sort((a, b) => b.postedAt.localeCompare(a.postedAt)).slice(0, limit)
}
