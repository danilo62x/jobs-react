import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { candidateCount } from '@/data/query'
import { JOB_AREAS, JOB_LEVELS, JOB_MODES, JOB_REGIMES } from '@/data/options'
import type { Job } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import IconBase from '@/components/ui/IconBase'
import { JobStatusPill } from '@/components/jobs/StatusPill'
import { TextField, SelectField, TextAreaField } from '@/components/ui/FormikField'

interface JobForm {
  title: string
  companyId: number
  area: string
  level: Job['level']
  regime: Job['regime']
  mode: Job['mode']
  location: string
  salaryFrom: number
  salaryTo: number
  description: string
}

export default function AppJobsPage() {
  const { t } = useTranslation()
  usePageTitle(t('appJobs.title'))
  const jobs = useJobsStore((s) => s.jobs)
  const companies = useJobsStore((s) => s.companies)
  const candidates = useJobsStore((s) => s.candidates)
  const createJob = useJobsStore((s) => s.createJob)
  const updateJob = useJobsStore((s) => s.updateJob)
  const publishJob = useJobsStore((s) => s.publishJob)
  const pauseJob = useJobsStore((s) => s.pauseJob)
  const closeJob = useJobsStore((s) => s.closeJob)
  const notify = useUiStore((s) => s.notifySuccess)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Job | null>(null)

  const schema = Yup.object({
    title: Yup.string().required(),
    salaryFrom: Yup.number().min(0).required(),
    salaryTo: Yup.number().min(0).required(),
  })

  const initial: JobForm = editing
    ? {
        title: editing.title,
        companyId: editing.companyId,
        area: editing.area,
        level: editing.level,
        regime: editing.regime,
        mode: editing.mode,
        location: editing.location,
        salaryFrom: editing.salaryFrom,
        salaryTo: editing.salaryTo,
        description: editing.description,
      }
    : {
        title: '',
        companyId: companies[0]?.id ?? 1,
        area: 'engenharia',
        level: 'pleno',
        regime: 'clt',
        mode: 'hibrido',
        location: '',
        salaryFrom: 0,
        salaryTo: 0,
        description: '',
      }

  function openNew() {
    setEditing(null)
    setModalOpen(true)
  }
  function openEdit(job: Job) {
    setEditing(job)
    setModalOpen(true)
  }

  const columns = useMemo<ColumnDef<Job, any>[]>(
    () => [
      {
        accessorKey: 'title',
        header: t('appJobs.columns.title'),
        cell: ({ row }) => (
          <Link to={`/app/vagas/${row.original.id}`} className="font-medium text-heading hover:text-brand-600">
            {row.original.title}
          </Link>
        ),
      },
      { accessorKey: 'area', header: t('appJobs.columns.area'), cell: ({ getValue }) => t(`areas.${getValue<string>()}`) },
      { accessorKey: 'level', header: t('appJobs.columns.level'), cell: ({ getValue }) => t(`jobs.levels.${getValue<string>()}`) },
      {
        id: 'candidates',
        header: t('appJobs.columns.candidates'),
        accessorFn: (row) => candidateCount(candidates, row.id),
        cell: ({ getValue }) => <span className="text-muted">{getValue<number>()}</span>,
      },
      {
        accessorKey: 'status',
        header: t('appJobs.columns.status'),
        cell: ({ getValue }) => <JobStatusPill status={getValue<Job['status']>()} />,
      },
      {
        id: 'actions',
        header: t('appJobs.columns.actions'),
        enableSorting: false,
        cell: ({ row }) => {
          const job = row.original
          return (
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => openEdit(job)} className="rounded-lg p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800" title={t('common.edit')}>
                <IconBase name="edit" size={16} />
              </button>
              {job.status !== 'aberta' && (
                <button type="button" onClick={() => { publishJob(job.id); notify(t('appJobs.published')) }} className="rounded-lg p-1.5 text-success-600 hover:bg-success-50 dark:hover:bg-success-500/10" title={t('appJobs.actions.publish')}>
                  <IconBase name="check-circle" size={16} />
                </button>
              )}
              {job.status === 'aberta' && (
                <button type="button" onClick={() => { pauseJob(job.id); notify(t('appJobs.paused')) }} className="rounded-lg p-1.5 text-warning-600 hover:bg-warning-50 dark:hover:bg-warning-500/10" title={t('appJobs.actions.pause')}>
                  <IconBase name="minus" size={16} />
                </button>
              )}
              {job.status !== 'encerrada' && (
                <button type="button" onClick={() => { closeJob(job.id); notify(t('appJobs.closed')) }} className="rounded-lg p-1.5 text-error-500 hover:bg-error-50 dark:hover:bg-error-500/10" title={t('appJobs.actions.close')}>
                  <IconBase name="x" size={16} />
                </button>
              )}
            </div>
          )
        },
      },
    ],
    [t, candidates, publishJob, pauseJob, closeJob, notify]
  )

  return (
    <>
      <PageHeader
        title={t('appJobs.title')}
        subtitle={t('appJobs.subtitle')}
        action={
          <button
            type="button"
            onClick={openNew}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('appJobs.newJob')}
          </button>
        }
      />

      <DataTable columns={columns} data={jobs} pageSize={10} />

      <ModalBase
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t('appJobs.editJob') : t('appJobs.createJob')}
        size="lg"
      >
        <Formik
          initialValues={initial}
          enableReinitialize
          validationSchema={schema}
          onSubmit={(values, { setSubmitting }) => {
            const payload = { ...values, companyId: Number(values.companyId), salaryFrom: Number(values.salaryFrom), salaryTo: Number(values.salaryTo) }
            if (editing) {
              updateJob(editing.id, payload)
              notify(t('appJobs.updated'))
            } else {
              createJob({
                ...payload,
                requirements: [],
                benefits: [],
                status: 'aberta',
              })
              notify(t('appJobs.created'))
            }
            setSubmitting(false)
            setModalOpen(false)
          }}
        >
          <Form className="space-y-4">
            <TextField name="title" label={t('appJobs.fields.title')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField name="companyId" label={t('appJobs.fields.company')}>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </SelectField>
              <SelectField name="area" label={t('appJobs.fields.area')}>
                {JOB_AREAS.map((a) => (
                  <option key={a} value={a}>{t(`areas.${a}`)}</option>
                ))}
              </SelectField>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField name="level" label={t('appJobs.fields.level')}>
                {JOB_LEVELS.map((l) => (
                  <option key={l} value={l}>{t(`jobs.levels.${l}`)}</option>
                ))}
              </SelectField>
              <SelectField name="regime" label={t('appJobs.fields.regime')}>
                {JOB_REGIMES.map((r) => (
                  <option key={r} value={r}>{t(`jobs.regimes.${r}`)}</option>
                ))}
              </SelectField>
              <SelectField name="mode" label={t('appJobs.fields.mode')}>
                {JOB_MODES.map((m) => (
                  <option key={m} value={m}>{t(`jobs.modes.${m}`)}</option>
                ))}
              </SelectField>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField name="location" label={t('appJobs.fields.location')} />
              <TextField name="salaryFrom" label={t('appJobs.fields.salaryFrom')} type="number" />
              <TextField name="salaryTo" label={t('appJobs.fields.salaryTo')} type="number" />
            </div>
            <TextAreaField name="description" label={t('appJobs.fields.description')} rows={3} />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {t('common.cancel')}
              </button>
              <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
                {t('common.save')}
              </button>
            </div>
          </Form>
        </Formik>
      </ModalBase>
    </>
  )
}
