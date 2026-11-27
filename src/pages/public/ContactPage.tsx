import { type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase'

export default function ContactPage() {
  const { t } = useTranslation()
  usePageTitle(t('contact.title'))
  const notify = useUiStore((s) => s.notifySuccess)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    notify(t('contact.success'))
    e.currentTarget.reset()
  }

  const info = [
    { icon: 'mail', label: t('contact.emailLabel'), value: 'contato@vagas.com' },
    { icon: 'phone', label: t('contact.phoneLabel'), value: '+55 11 4002-8922' },
    { icon: 'map-pin', label: t('contact.addressLabel'), value: 'Av. Paulista, 1000 — São Paulo, SP' },
  ]

  const inputClass =
    'focus-ring h-11 w-full rounded-lg border border-themed bg-card-bg px-3.5 text-sm text-body surface-card'

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('contact.title')}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{t('contact.subtitle')}</p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <h2 className="text-lg font-semibold text-heading">{t('contact.infoTitle')}</h2>
          {info.map((i) => (
            <div key={i.label} className="surface-card flex items-center gap-3 rounded-xl border p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={i.icon} size={18} />
              </span>
              <div>
                <p className="text-xs text-muted">{i.label}</p>
                <p className="text-sm font-medium text-heading">{i.value}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="surface-card space-y-4 rounded-2xl border p-6 lg:col-span-2 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading">{t('contact.name')}</label>
              <input required className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading">{t('contact.email')}</label>
              <input type="email" required className={inputClass} />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('contact.subject')}</label>
            <input required className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading">{t('contact.message')}</label>
            <textarea
              required
              rows={5}
              className="focus-ring w-full rounded-lg border border-themed bg-card-bg px-3.5 py-2.5 text-sm text-body surface-card"
            />
          </div>
          <button
            type="submit"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="mail" size={16} /> {t('contact.send')}
          </button>
        </form>
      </div>
    </div>
  )
}
