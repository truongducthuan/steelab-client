import { useNavigate } from 'react-router-dom'

interface BreadcrumbItem {
  label: string
  path?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && (
            <svg
              className="w-4 h-4 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
          {item.path ? (
            <button
              onClick={() => navigate(item.path!)}
              className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal hover:underline hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-text-primary-light dark:text-white text-sm font-medium leading-normal">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
