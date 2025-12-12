import type { GeneralSettings, Language } from '../types'
import { languageOptions } from '../data/mockData'

interface GeneralSectionProps {
  settings: GeneralSettings
  onUpdate: (settings: Partial<GeneralSettings>) => void
}

export function GeneralSection({ settings, onUpdate }: GeneralSectionProps) {
  return (
    <section>
      <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
        Cài đặt chung
      </h2>
      <p className="text-text-secondary-light dark:text-text-secondary-dark mb-6">
        Quản lý các cài đặt chung cho ứng dụng.
      </p>

      <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Language */}
          <div>
            <label
              className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1"
              htmlFor="language"
            >
              Ngôn ngữ
            </label>
            <select
              id="language"
              value={settings.language}
              onChange={e => onUpdate({ language: e.target.value as Language })}
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            >
              {languageOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1">
              Giao diện
            </label>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => onUpdate({ theme: 'light' })}
                className={`flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-lg transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-primary/10 text-primary border-2 border-primary ring-2 ring-primary/20'
                    : 'bg-background-light dark:bg-background-dark text-text-secondary-light dark:text-text-secondary-dark border-2 border-transparent hover:border-border-light dark:hover:border-border-dark'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                Sáng
              </button>
              <button
                onClick={() => onUpdate({ theme: 'dark' })}
                className={`flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-lg transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-primary/10 text-primary border-2 border-primary ring-2 ring-primary/20'
                    : 'bg-background-light dark:bg-background-dark text-text-secondary-light dark:text-text-secondary-dark border-2 border-transparent hover:border-border-light dark:hover:border-border-dark'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
                Tối
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
