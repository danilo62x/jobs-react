import { useTranslation } from 'react-i18next'
import IconBase from '@/components/ui/IconBase'

export interface FilterSelect {
  key: string
  value: string
  options: { value: string; label: string }[]
  placeholder: string
}

interface Props {
  /** free-text search value */
  query?: string
  onQueryChange?: (v: string) => void
  queryPlaceholder?: string
  /** optional second text field (e.g. location) */
  secondary?: { value: string; placeholder: string; onChange: (v: string) => void }
  selects: FilterSelect[]
  onSelectChange: (key: string, value: string) => void
  onReset?: () => void
}

const control =
  'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

/** Reusable filter row: text search + a set of dropdowns + reset. */
export default function FilterBar({
  query,
  onQueryChange,
  queryPlaceholder,
  secondary,
  selects,
  onSelectChange,
  onReset,
}: Props) {
  const { t } = useTranslation()

  return (
    <div className="surface-card flex flex-wrap items-center gap-3 rounded-2xl border p-3">
      {onQueryChange && (
        <div className="relative min-w-[200px] flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconBase name="search" size={16} />
          </span>
          <input
            value={query ?? ''}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={queryPlaceholder ?? t('common.search')}
            className="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
          />
        </div>
      )}

      {secondary && (
        <div className="relative min-w-[160px]">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconBase name="map-pin" size={16} />
          </span>
          <input
            value={secondary.value}
            onChange={(e) => secondary.onChange(e.target.value)}
            placeholder={secondary.placeholder}
            className="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
          />
        </div>
      )}

      {selects.map((s) => (
        <select
          key={s.key}
          value={s.value}
          onChange={(e) => onSelectChange(s.key, e.target.value)}
          className={control}
        >
          <option value="">{s.placeholder}</option>
          {s.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ))}

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="flex h-10 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <IconBase name="filter" size={15} /> {t('common.clear')}
        </button>
      )}
    </div>
  )
}
