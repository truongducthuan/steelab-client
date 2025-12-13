import type { FormField, FormSection, ContractFormData } from '../types'

interface Step2FormInputProps {
  sections: FormSection[]
  fields: FormField[]
  formData: ContractFormData
  onFieldChange: (fieldId: string, value: string) => void
}

export function Step2FormInput({ sections, fields, formData, onFieldChange }: Step2FormInputProps) {
  const getFieldsBySection = (sectionId: string) => {
    return fields.filter(field => field.section === sectionId)
  }

  const renderField = (field: FormField) => {
    const value = formData[field.id as keyof ContractFormData] || ''

    const baseInputClass =
      'w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-text-primary-light dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors'

    switch (field.type) {
      case 'select':
        return (
          <select
            id={field.id}
            value={value}
            onChange={e => onFieldChange(field.id, e.target.value)}
            className={baseInputClass}
          >
            <option value="">-- Chọn --</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )

      case 'textarea':
        return (
          <textarea
            id={field.id}
            value={value}
            onChange={e => onFieldChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            rows={4}
            className={baseInputClass}
          />
        )

      case 'date':
        return (
          <input
            type="date"
            id={field.id}
            value={value}
            onChange={e => onFieldChange(field.id, e.target.value)}
            className={baseInputClass}
          />
        )

      default:
        return (
          <input
            type={field.type}
            id={field.id}
            value={value}
            onChange={e => onFieldChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            className={baseInputClass}
          />
        )
    }
  }

  return (
    <div>
      <h3 className="text-text-primary-light dark:text-white tracking-light text-2xl font-bold leading-tight text-left pb-2 pt-5">
        Bước 2: Nhập thông tin
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-8">
        Điền đầy đủ thông tin các bên và các điều khoản của hợp đồng.
      </p>

      <div className="space-y-8">
        {sections.map(section => (
          <div
            key={section.id}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
          >
            <h4 className="text-lg font-semibold text-text-primary-light dark:text-white mb-1">
              {section.title}
            </h4>
            {section.description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{section.description}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getFieldsBySection(section.id).map(field => (
                <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-text-primary-light dark:text-gray-300 mb-1.5"
                  >
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  {renderField(field)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
