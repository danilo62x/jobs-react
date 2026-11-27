import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useSearchStore } from '@/stores/search'
import { jobAreas, openJobsCount, recentJobs } from '@/data/query'
import IconBase from '@/components/ui/IconBase'
import JobCard from '@/components/jobs/JobCard'
import CompanyCard from '@/components/jobs/CompanyCard'

export default function HomePage() {
  const { t } = useTranslation()
  usePageTitle()
  const navigate = useNavigate()
  const jobs = useJobsStore((s) => s.jobs)
  const companies = useJobsStore((s) => s.companies)
  const setMany = useSearchStore((s) => s.setMany)

  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')

  const areas = jobAreas(jobs.filter((j) => j.status === 'aberta')).slice(0, 8)
  const featured = recentJobs(jobs.filter((j) => j.status === 'aberta'), 6)
  const featuredCompanies = companies.slice(0, 6)
  const stats = {
    jobs: openJobsCount(jobs),
    companies: companies.length,
    hires: useJobsStore.getState().candidates.filter((c) => c.stage === 'contratado').length,
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault()
    setMany({ query, location })
    navigate('/vagas')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-brand-100/60 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900" />
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">{t('home.heroTitle')}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{t('home.heroSubtitle')}</p>

          <form
            onSubmit={handleSearch}
            className="surface-card mx-auto mt-10 flex max-w-3xl flex-col gap-3 rounded-2xl border p-3 shadow-theme-lg sm:flex-row"
          >
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                <IconBase name="search" size={18} />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('jobs.searchTitle')}
                className="focus-ring h-12 w-full rounded-lg border border-themed bg-transparent pl-11 pr-3 text-sm text-body"
              />
            </div>
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                <IconBase name="map-pin" size={18} />
              </span>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t('jobs.locationPlaceholder')}
                className="focus-ring h-12 w-full rounded-lg border border-themed bg-transparent pl-11 pr-3 text-sm text-body"
              />
            </div>
            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              <IconBase name="search" size={18} /> {t('home.searchButton')}
            </button>
          </form>

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-6">
            {[
              { value: `${stats.jobs}+`, label: t('home.stats.jobs') },
              { value: `${stats.companies}+`, label: t('home.stats.companies') },
              { value: `${stats.hires}+`, label: t('home.stats.hires') },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular areas */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-heading">{t('home.popularAreas')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {areas.map((a) => (
            <button
              key={a.area}
              type="button"
              onClick={() => {
                setMany({ area: a.area, query: '', location: '' })
                navigate('/vagas')
              }}
              className="surface-card flex items-center justify-between rounded-xl border p-4 text-left transition hover:shadow-theme-md"
            >
              <div>
                <p className="text-sm font-semibold text-heading">{t(`areas.${a.area}`)}</p>
                <p className="mt-0.5 text-xs text-muted">{t('jobs.results', { count: a.count })}</p>
              </div>
              <IconBase name="arrow-right" size={16} className="text-brand-500" />
            </button>
          ))}
        </div>
      </section>

      {/* Featured jobs */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-heading">{t('home.featuredJobs')}</h2>
          <Link to="/vagas" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
            {t('common.viewAll')} <IconBase name="arrow-right" size={15} />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </section>

      {/* Featured companies */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-heading">{t('home.featuredCompanies')}</h2>
          <Link to="/empresas" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
            {t('common.viewAll')} <IconBase name="arrow-right" size={15} />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCompanies.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card-bg surface-card border-y border-themed">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading">{t('home.howItWorks')}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              { icon: 'search', title: t('home.step1Title'), desc: t('home.step1Desc') },
              { icon: 'user-plus', title: t('home.step2Title'), desc: t('home.step2Desc') },
              { icon: 'award', title: t('home.step3Title'), desc: t('home.step3Desc') },
            ].map((s, i) => (
              <div key={s.title} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                  <IconBase name={s.icon} size={26} />
                </span>
                <p className="mt-4 text-xs font-semibold text-brand-500">0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-heading">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold">{t('home.ctaTitle')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-50">{t('home.ctaDesc')}</p>
          <Link
            to="/registro"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
          >
            <IconBase name="file-text" size={18} /> {t('home.ctaButton')}
          </Link>
        </div>
      </section>
    </>
  )
}
