type Size = 'sm' | 'md' | 'lg'

interface Props {
  src?: string
  name: string
  size?: Size
}

const SIZE_MAP: Record<Size, string> = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}

/** Square company logo with a graceful initials fallback. */
export default function Logo({ src, name, size = 'md' }: Props) {
  return src ? (
    <img
      src={src}
      alt={name}
      className={`shrink-0 rounded-xl border border-themed object-cover ${SIZE_MAP[size]}`}
    />
  ) : (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-brand-500 font-bold text-white ${SIZE_MAP[size]}`}
    >
      {initials(name)}
    </span>
  )
}
