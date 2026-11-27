// Domain model for the Jobs / Recruitment template. Human-readable labels render
// via i18n keys (stage labels, levels, regimes, modes); raw values (names, salary
// numbers, dates) live in the mock data and stores directly.

/** ATS pipeline stages, in flow order. `contratado`/`reprovado` are terminal. */
export type StageId =
  | 'inscrito'
  | 'triagem'
  | 'entrevista'
  | 'teste'
  | 'proposta'
  | 'contratado'
  | 'reprovado'

export interface Stage {
  id: StageId
  /** i18n key suffix under `stages.<id>` */
  nameKey: string
  /** hex used for the column accent / stage pill */
  color: string
}

export type JobLevel = 'junior' | 'pleno' | 'senior'
export type JobRegime = 'clt' | 'pj' | 'estagio'
export type JobMode = 'presencial' | 'hibrido' | 'remoto'
export type JobStatus = 'aberta' | 'pausada' | 'encerrada'

export interface Job {
  id: number
  title: string
  slug: string
  companyId: number
  /** functional area key under `areas.<area>` */
  area: string
  level: JobLevel
  location: string
  regime: JobRegime
  mode: JobMode
  salaryFrom: number
  salaryTo: number
  description: string
  requirements: string[]
  benefits: string[]
  status: JobStatus
  /** ISO date (YYYY-MM-DD) the job was published */
  postedAt: string
}

export type CompanySize = 'startup' | 'pequena' | 'media' | 'grande'

export interface Company {
  id: number
  name: string
  logo: string
  industry: string
  size: CompanySize
  location: string
  website: string
  about: string
}

export interface Candidate {
  id: number
  name: string
  avatar: string
  /** current job title / headline */
  headline: string
  email: string
  phone: string
  location: string
  /** the job this candidate applied to */
  jobId: number
  stage: StageId
  /** recruiter score 0–100 */
  score: number
  skills: string[]
  /** mock résumé summary text */
  resume: string
  /** ISO date the candidate applied */
  appliedAt: string
  source: string
}

export interface Application {
  id: number
  candidateId: number
  jobId: number
  stage: StageId
  appliedAt: string
}

/** Dashboard period series (applications/hires per month). */
export interface DashboardSeries {
  categories: string[]
  applications: number[]
  hires: number[]
}
