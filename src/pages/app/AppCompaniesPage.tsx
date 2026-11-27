import { useMemo, useState } from 'react'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { openJobsCount } from '@/data/query'
import type { Company } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import IconBase from '@/components/ui/IconBase'
import Logo from '@/components/jobs/Logo'
import { TextField, TextAreaField, SelectField } from '@/components/ui/FormikField'

const SIZES: Company['size'][] = ['startup', 'pequena', 'media', 'grande']

interface CompanyForm {
  name: string
  industry: string
  size: Company['size']
  location: string
  website: string
  about: string
}

export default function AppCompaniesPage() {
  const { t } = useTranslation()
  usePageTitle(t('appCompanies.title'))
  const companies = useJobsStore((s) => s.companies)
  const jobs = useJobsStore((s) => s.jobs)
  const createCompany = useJobsStore((s) => s.createCompany)
  const updateCompany = useJobsStore((s) => s.updateCompany)
  const notify = useUiStore((s) => s.notifySuccess)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Company | null>(null)

  const schema = Yup.object({ name: Yup.string().required() })

  const initial: CompanyForm = editing
    ? { name: editing.name, industry: editing.industry, size: editing.size, location: editing.location, website: editing.website, about: editing.about }
    : { name: '', industry: '', size: 'media', location: '', website: '', about: '' }

  const columns = useMemo<ColumnDef<Company, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('appCompanies.columns.name'),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Logo src={row.original.logo} name={row.original.name} size="sm" />
            <span className="font-medium text-heading">{row.original.name}</span>
          </div>
        ),
      },
      { accessorKey: 'industry', header: t('appCompanies.columns.industry') },
      { accessorKey: 'location', header: t('appCompanies.columns.location') },
      {
        id: 'openJobs',
        header: t('appCompanies.columns.openJobs'),
        accessorFn: (row) => openJobsCount(jobs, row.id),
        cell: ({ getValue }) => <span className="text-muted">{getValue<number>()}</span>,
      },
      {
        id: 'actions',
        header: t('appCompanies.columns.actions'),
        enableSorting: false,
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => { setEditing(row.original); setModalOpen(true) }}
            className="rounded-lg p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800"
            title={t('common.edit')}
          >
            <IconBase name="edit" size={16} />
          </button>
        ),
      },
    ],
    [t, jobs]
  )

  return (
    <>
      <PageHeader
        title={t('appCompanies.title')}
        subtitle={t('appCompanies.subtitle')}
        action={
          <button
            type="button"
            onClick={() => { setEditing(null); setModalOpen(true) }}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('appCompanies.newCompany')}
          </button>
        }
      />

      <DataTable columns={columns} data={companies} pageSize={10} />

      <ModalBase open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? t('appCompanies.editCompany') : t('appCompanies.newCompany')} size="md">
        <Formik
          initialValues={initial}
          enableReinitialize
          validationSchema={schema}
          onSubmit={(values, { setSubmitting }) => {
            if (editing) {
              updateCompany(editing.id, values)
              notify(t('appCompanies.updated'))
            } else {
              createCompany(values)
              notify(t('appCompanies.created'))
            }
            setSubmitting(false)
            setModalOpen(false)
          }}
        >
          <Form className="space-y-4">
            <TextField name="name" label={t('companies.fields.name')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="industry" label={t('companies.fields.industry')} />
              <SelectField name="size" label={t('companies.fields.size')}>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{t(`companies.sizes.${s}`)}</option>
                ))}
              </SelectField>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="location" label={t('companies.fields.location')} />
              <TextField name="website" label={t('companies.fields.website')} />
            </div>
            <TextAreaField name="about" label={t('companies.fields.about')} rows={3} />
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
