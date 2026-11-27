const LOCALE_MAP: Record<string, { locale: string; currency: string }> = {
  'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
  en: { locale: 'en-US', currency: 'USD' },
  es: { locale: 'es-ES', currency: 'EUR' },
}

function cfgFor(lang: string) {
  return LOCALE_MAP[lang] ?? LOCALE_MAP['pt-BR']
}

/** Format a single currency value respecting the active i18n language (BRL by default). */
export function formatCurrency(value: number, lang = 'pt-BR'): string {
  const cfg = cfgFor(lang)
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.currency,
    maximumFractionDigits: 0,
  }).format(value)
}

/** Format a salary range, e.g. "R$ 9.000 – R$ 12.000". */
export function formatSalary(from: number, to: number, lang = 'pt-BR'): string {
  return `${formatCurrency(from, lang)} – ${formatCurrency(to, lang)}`
}

/** Compact number format, e.g. 2840 -> 2.8k */
export function formatCompact(value: number, lang = 'pt-BR'): string {
  const cfg = cfgFor(lang)
  return new Intl.NumberFormat(cfg.locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

/** Locale-aware medium date format. */
export function formatDate(iso: string, lang = 'pt-BR'): string {
  const cfg = cfgFor(lang)
  return new Intl.DateTimeFormat(cfg.locale, { dateStyle: 'medium' }).format(new Date(iso))
}

/** Short day+month (e.g. 12 mai). */
export function formatDayMonth(iso: string, lang = 'pt-BR'): string {
  const cfg = cfgFor(lang)
  return new Intl.DateTimeFormat(cfg.locale, { day: '2-digit', month: 'short' }).format(new Date(iso))
}

/** Relative "time ago" from an ISO date, localized. */
export function timeAgo(iso: string, lang = 'pt-BR'): string {
  const cfg = cfgFor(lang)
  const rtf = new Intl.RelativeTimeFormat(cfg.locale, { numeric: 'auto' })
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (Math.abs(mins) < 60) return rtf.format(-mins, 'minute')
  const hours = Math.round(mins / 60)
  if (Math.abs(hours) < 24) return rtf.format(-hours, 'hour')
  const days = Math.round(hours / 24)
  if (Math.abs(days) < 30) return rtf.format(-days, 'day')
  const months = Math.round(days / 30)
  return rtf.format(-months, 'month')
}
