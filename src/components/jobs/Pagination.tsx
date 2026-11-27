import IconBase from '@/components/ui/IconBase'

interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

/** Numbered pagination control (1-based). Hidden when there's a single page. */
export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
        aria-label="Previous"
      >
        <IconBase name="chevron-right" size={16} className="rotate-180" />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${
            p === page
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
        aria-label="Next"
      >
        <IconBase name="chevron-right" size={16} />
      </button>
    </nav>
  )
}
