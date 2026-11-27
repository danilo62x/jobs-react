import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import SwitchToggle from '@/components/ui/SwitchToggle'

const inputClass = 'focus-ring h-11 w-full rounded-lg border border-themed bg-card-bg px-3.5 text-sm text-body surface-card'

export default function SettingsPage() {
  const { t } = useTranslation()
  usePageTitle(t('settings.title'))
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const notify = useUiStore((s) => s.notifySuccess)
  const [tab, setTab] = useState(0)

  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [role, setRole] = useState(user?.role ?? '')

  const [companyName, setCompanyName] = useState(user?.company ?? '')
  const [website, setWebsite] = useState('vagas.com')
  const [industry, setIndustry] = useState('Tecnologia')

  const [notifApps, setNotifApps] = useState(true)
  const [notifInterviews, setNotifInterviews] = useState(true)
  const [notifWeekly, setNotifWeekly] = useState(false)

  function saveProfile() {
    updateProfile({ name, email, role })
    notify(t('settings.saved'))
  }
  function saveCompany() {
    updateProfile({ company: companyName })
    notify(t('settings.saved'))
  }

  const tabs = [
    {
      label: t('settings.tabs.profile'),
      icon: 'user',
      content: (
        <div className="surface-card max-w-lg space-y-4 rounded-2xl border p-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.profile.name')}</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.profile.email')}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.profile.role')}</label>
            <input value={role} onChange={(e) => setRole(e.target.value)} className={inputClass} />
          </div>
          <button type="button" onClick={saveProfile} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {t('settings.profile.save')}
          </button>
        </div>
      ),
    },
    {
      label: t('settings.tabs.company'),
      icon: 'building',
      content: (
        <div className="surface-card max-w-lg space-y-4 rounded-2xl border p-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.company.name')}</label>
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.company.website')}</label>
            <input value={website} onChange={(e) => setWebsite(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('settings.company.industry')}</label>
            <input value={industry} onChange={(e) => setIndustry(e.target.value)} className={inputClass} />
          </div>
          <button type="button" onClick={saveCompany} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {t('settings.company.save')}
          </button>
        </div>
      ),
    },
    {
      label: t('settings.tabs.notifications'),
      icon: 'bell',
      content: (
        <div className="surface-card max-w-lg divide-y divide-themed rounded-2xl border">
          {[
            { title: t('settings.notifications.newApplications'), desc: t('settings.notifications.newApplicationsDesc'), value: notifApps, set: setNotifApps },
            { title: t('settings.notifications.interviews'), desc: t('settings.notifications.interviewsDesc'), value: notifInterviews, set: setNotifInterviews },
            { title: t('settings.notifications.weekly'), desc: t('settings.notifications.weeklyDesc'), value: notifWeekly, set: setNotifWeekly },
          ].map((row) => (
            <div key={row.title} className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-sm font-medium text-heading">{row.title}</p>
                <p className="mt-0.5 text-xs text-muted">{row.desc}</p>
              </div>
              <SwitchToggle
                checked={row.value}
                onChange={(v) => {
                  row.set(v)
                  notify(t('settings.saved'))
                }}
              />
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
    </>
  )
}
