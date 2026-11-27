import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APPLICATIONS, CANDIDATES, COMPANIES, JOBS } from '@/data/mock'
import type { Application, Candidate, Company, Job, StageId } from '@/data/types'

interface JobsState {
  jobs: Job[]
  companies: Company[]
  candidates: Candidate[]
  applications: Application[]
  /** persisted ATS board filter (selected job, '' = all) */
  jobFilter: number | ''

  // --- Jobs lifecycle ---
  createJob: (j: Omit<Job, 'id' | 'postedAt' | 'slug'>) => Job
  updateJob: (id: number, patch: Partial<Job>) => void
  publishJob: (id: number) => void
  pauseJob: (id: number) => void
  closeJob: (id: number) => void
  removeJob: (id: number) => void

  // --- Companies ---
  createCompany: (c: Omit<Company, 'id' | 'logo'>) => Company
  updateCompany: (id: number, patch: Partial<Company>) => void
  removeCompany: (id: number) => void

  // --- Candidates / ATS ---
  addCandidate: (c: Omit<Candidate, 'id' | 'avatar' | 'appliedAt'>) => Candidate
  updateCandidate: (id: number, patch: Partial<Candidate>) => void
  removeCandidate: (id: number) => void
  /** Kanban: move a candidate to a new pipeline stage. */
  moveStage: (id: number, stage: StageId) => void

  /** Public apply: create a candidate + application for a job. */
  applyToJob: (jobId: number, data: { name: string; email: string; phone?: string; resume?: string; skills?: string[] }) => Candidate

  setJobFilter: (jobId: number | '') => void
}

let seq = 9000
const nextId = () => ++seq
const _OFF = ['1497366216548-37526070297c','1497366811353-6870744d04b2','1542744173-8e7e53415bb0','1568992687947-868a62a9f521','1521737711867-e3b97375f902','1504384308090-c894fdcc538d','1560264280-88b68371db39','1486312338219-ce68d2c6f44d','1521791136064-7986c2920216','1560472354-b33ff0c44a43','1516321318423-f06f85e504b3','1600880292203-757bb62b4baf']
const _PEO = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _jh(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEO[_jh(`jbcand-${id}`) % _PEO.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const colLogo = (id: number) => `https://images.unsplash.com/photo-${_OFF[_jh(`jbco-${id}`) % _OFF.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const today = () => new Date().toISOString().slice(0, 10)
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const useJobsStore = create<JobsState>()(
  persist(
    (set, get) => ({
      jobs: JOBS,
      companies: COMPANIES,
      candidates: CANDIDATES,
      applications: APPLICATIONS,
      jobFilter: '',

      createJob(j) {
        const id = nextId()
        const job: Job = { ...j, id, slug: `${slugify(j.title)}-${id}`, postedAt: today() }
        set({ jobs: [job, ...get().jobs] })
        return job
      },
      updateJob(id, patch) {
        set({ jobs: get().jobs.map((j) => (j.id === id ? { ...j, ...patch } : j)) })
      },
      publishJob(id) {
        get().updateJob(id, { status: 'aberta' })
      },
      pauseJob(id) {
        get().updateJob(id, { status: 'pausada' })
      },
      closeJob(id) {
        get().updateJob(id, { status: 'encerrada' })
      },
      removeJob(id) {
        set({ jobs: get().jobs.filter((j) => j.id !== id) })
      },

      createCompany(c) {
        const id = nextId()
        const company: Company = { ...c, id, logo: colLogo(id) }
        set({ companies: [company, ...get().companies] })
        return company
      },
      updateCompany(id, patch) {
        set({ companies: get().companies.map((c) => (c.id === id ? { ...c, ...patch } : c)) })
      },
      removeCompany(id) {
        set({ companies: get().companies.filter((c) => c.id !== id) })
      },

      addCandidate(c) {
        const id = nextId()
        const candidate: Candidate = { ...c, id, avatar: av(id), appliedAt: today() }
        set({ candidates: [candidate, ...get().candidates] })
        return candidate
      },
      updateCandidate(id, patch) {
        set({ candidates: get().candidates.map((c) => (c.id === id ? { ...c, ...patch } : c)) })
      },
      removeCandidate(id) {
        set({ candidates: get().candidates.filter((c) => c.id !== id) })
      },
      moveStage(id, stage) {
        set({ candidates: get().candidates.map((c) => (c.id === id ? { ...c, stage } : c)) })
        const app = get().applications.find((a) => a.candidateId === id)
        if (app) {
          set({ applications: get().applications.map((a) => (a.candidateId === id ? { ...a, stage } : a)) })
        }
      },

      applyToJob(jobId, data) {
        const candidate = get().addCandidate({
          name: data.name,
          headline: data.name,
          email: data.email,
          phone: data.phone ?? '',
          location: '—',
          jobId,
          stage: 'inscrito',
          score: 0,
          skills: data.skills ?? [],
          resume: data.resume || '—',
          source: 'Site de carreiras',
        })
        const application: Application = {
          id: nextId(),
          candidateId: candidate.id,
          jobId,
          stage: 'inscrito',
          appliedAt: candidate.appliedAt,
        }
        set({ applications: [application, ...get().applications] })
        return candidate
      },

      setJobFilter(jobId) {
        set({ jobFilter: jobId })
      },
    }),
    {
      name: 'jb-jobs',
      partialize: (s) => ({
        jobs: s.jobs,
        companies: s.companies,
        candidates: s.candidates,
        applications: s.applications,
        jobFilter: s.jobFilter,
      }),
    }
  )
)
