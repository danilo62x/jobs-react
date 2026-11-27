import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { useApplyStore } from '@/stores/apply'
import { companyById } from '@/data/query'
import { formatSalary, timeAgo } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'
import ModalBase from '@/components/ui/ModalBase'
import EmptyState from '@/components/ui/EmptyState'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Logo from '@/components/jobs/Logo'
import { JobStatusPill } from '@/components/jobs/StatusPill'
import { TextField, TextAreaField } from '@/components/ui/FormikField'

export default function JobDetailPage() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const jobs = useJobsStore((s) => s.jobs)
  const companies = useJobsStore((s) => s.companies)
  const applyToJob = useJobsStore((s) => s.applyToJob)
  const notify = useUiStore((s) => s.notifySuccess)
  const { jobSlug, draft, setDraft, clearDraft } = useApplyStore()
  const [modalOpen, setModalOpen] = useState(false)

  const job = jobs.find((j) => j.slug === slug)
  usePageTitle(job?.title)

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          icon="briefcase"
          title={t('jobs.empty')}
          action={
            <Link to="/vagas" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {t('jobs.title')}
            </Link>
          }
        />
      </div>
    )
  }

  const company = companyById(companies, job.companyId)
  const initial = jobSlug === job.slug ? draft : { name: '', email: '', phone: '', linkedin: '', message: '' }

  const schema = Yup.object({
    name: Yup.string().required(),
    email: Yup.string().email().required(),
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('nav.jobs'), href: '/vagas' }, { label: job.title }]} />

      <div className="surface-card mt-6 rounded-2xl border p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Logo src={company?.logo} name={company?.name ?? '?'} size="lg" />
            <div>
              <h1 className="text-2xl font-bold text-heading md:text-3xl">{job.title}</h1>
              <p className="mt-1 text-sm text-muted">{company?.name}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                <IconBase name="clock" size={13} /> {t('jobs.postedAt')} {timeAgo(job.postedAt, i18n.language)}
              </p>
            </div>
          </div>
          <JobStatusPill status={job.status} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge color="gray" icon="map-pin">{job.location}</Badge>
          <Badge color="gray">{t(`jobs.modes.${job.mode}`)}</Badge>
          <Badge color="gray">{t(`jobs.levels.${job.level}`)}</Badge>
          <Badge color="gray">{t(`jobs.regimes.${job.regime}`)}</Badge>
          <Badge color="brand">{t(`areas.${job.area}`)}</Badge>
        </div>

        <div className="mt-6 rounded-xl border border-themed p-4">
          <p className="text-xs text-muted">{t('jobs.salaryRange')}</p>
          <p className="mt-1 text-lg font-bold text-brand-600 dark:text-brand-400">
            {formatSalary(job.salaryFrom, job.salaryTo, i18n.language)}
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-base font-semibold text-heading">{t('jobs.about')}</h2>
          <p className="mt-2 text-sm text-muted">{job.description}</p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold text-heading">{t('jobs.requirements')}</h2>
            <ul className="mt-3 space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-body">
                  <IconBase name="check" size={16} className="mt-0.5 text-brand-500" /> {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-semibold text-heading">{t('jobs.benefits')}</h2>
            <ul className="mt-3 space-y-2">
              {job.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-body">
                  <IconBase name="heart" size={16} className="mt-0.5 text-success-500" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {company && (
          <div className="mt-6 rounded-xl border border-themed p-4">
            <h2 className="text-base font-semibold text-heading">{t('jobs.aboutCompany')}</h2>
            <div className="mt-3 flex items-start gap-3">
              <Logo src={company.logo} name={company.name} size="md" />
              <div>
                <p className="text-sm font-medium text-heading">{company.name}</p>
                <p className="mt-0.5 text-sm text-muted">{company.about}</p>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          disabled={job.status !== 'aberta'}
          className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50 sm:w-auto sm:px-8"
        >
          <IconBase name="user-plus" size={18} /> {job.status === 'aberta' ? t('jobs.apply') : t('jobs.applyForm.closed')}
        </button>
      </div>

      <ModalBase open={modalOpen} onClose={() => setModalOpen(false)} title={t('jobs.applyForm.title', { job: job.title })} size="md">
        <Formik
          initialValues={initial}
          enableReinitialize
          validationSchema={schema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            applyToJob(job.id, {
              name: values.name,
              email: values.email,
              phone: values.phone,
              resume: values.message,
            })
            notify(t('jobs.applyForm.success'))
            clearDraft()
            setSubmitting(false)
            resetForm()
            setModalOpen(false)
          }}
        >
          {({ values }) => (
            <Form
              className="space-y-4"
              onBlur={() => setDraft(job.slug, values)}
            >
              <TextField name="name" label={t('jobs.applyForm.name')} />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField name="email" label={t('jobs.applyForm.email')} type="email" />
                <TextField name="phone" label={t('jobs.applyForm.phone')} hint={t('common.optional')} />
              </div>
              <TextField name="linkedin" label={t('jobs.applyForm.linkedin')} placeholder="https://linkedin.com/in/..." hint={t('common.optional')} />
              <TextAreaField name="message" label={t('jobs.applyForm.message')} rows={3} hint={t('jobs.applyForm.draftSaved')} />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  {t('common.cancel')}
                </button>
                <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
                  {t('jobs.applyForm.submit')}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </ModalBase>
    </div>
  )
}
