interface Props {
  label: string
  active?: boolean
  onClick?: () => void
}

/** Small pill for a candidate / job skill. Clickable when `onClick` is set. */
export default function SkillTag({ label, active = false, onClick }: Props) {
  const base =
    'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition'
  const styles = active
    ? 'bg-brand-500 text-white'
    : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} ${styles} hover:opacity-90`}>
        {label}
      </button>
    )
  }
  return <span className={`${base} ${styles}`}>{label}</span>
}
