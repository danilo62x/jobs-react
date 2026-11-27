import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

export default function AboutPage() {
  const { t } = useTranslation()
  usePageTitle(t('about.title'))

  const values = [
    { icon: 'shield-check', title: t('about.values.transparency'), desc: t('about.values.transparencyDesc') },
    { icon: 'zap', title: t('about.values.speed'), desc: t('about.values.speedDesc') },
    { icon: 'users', title: t('about.values.diversity'), desc: t('about.values.diversityDesc') },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('about.title')}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{t('about.subtitle')}</p>
      </div>

      <div className="surface-card mt-12 rounded-2xl border p-8">
        <h2 className="text-xl font-bold text-heading">{t('about.missionTitle')}</h2>
        <p className="mt-3 text-muted">{t('about.missionBody')}</p>
      </div>

      <div className="mt-12">
        <h2 className="text-center text-2xl font-bold text-heading">{t('about.valuesTitle')}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="surface-card rounded-2xl border p-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={v.icon} size={26} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-heading">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
