import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { JobFilters } from '@/data/query'

/** Public job-board search + filter state (persisted across sessions). */
interface SearchState extends JobFilters {
  setFilter: <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => void
  setMany: (patch: Partial<JobFilters>) => void
  reset: () => void
}

const EMPTY: JobFilters = {
  query: '',
  location: '',
  area: '',
  level: '',
  regime: '',
  mode: '',
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      ...EMPTY,
      setFilter(key, value) {
        set({ [key]: value } as Partial<SearchState>)
      },
      setMany(patch) {
        set(patch as Partial<SearchState>)
      },
      reset() {
        set({ ...EMPTY })
      },
    }),
    { name: 'jb-search' }
  )
)
