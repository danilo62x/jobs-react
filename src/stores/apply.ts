import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ApplyDraft {
  name: string
  email: string
  phone: string
  linkedin: string
  message: string
}

const EMPTY: ApplyDraft = { name: '', email: '', phone: '', linkedin: '', message: '' }

/** Persisted in-progress job application draft (per job slug). */
interface ApplyState {
  /** slug of the job the draft belongs to */
  jobSlug: string | null
  draft: ApplyDraft
  setDraft: (slug: string, patch: Partial<ApplyDraft>) => void
  clearDraft: () => void
}

export const useApplyStore = create<ApplyState>()(
  persist(
    (set, get) => ({
      jobSlug: null,
      draft: { ...EMPTY },
      setDraft(slug, patch) {
        // starting a draft for a different job resets the previous one
        const base = get().jobSlug === slug ? get().draft : EMPTY
        set({ jobSlug: slug, draft: { ...base, ...patch } })
      },
      clearDraft() {
        set({ jobSlug: null, draft: { ...EMPTY } })
      },
    }),
    { name: 'jb-apply' }
  )
)
