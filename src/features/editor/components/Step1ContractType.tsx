import type { ContractType, ContractTypeId } from '../types'
import { ContractTypeCard } from './ContractTypeCard'

interface Step1ContractTypeProps {
  contractTypes: ContractType[]
  selectedType: ContractTypeId | null
  onSelect: (id: ContractTypeId) => void
}

export function Step1ContractType({
  contractTypes,
  selectedType,
  onSelect
}: Step1ContractTypeProps) {
  return (
    <div>
      <h3 className="text-text-primary-light dark:text-white tracking-light text-2xl font-bold leading-tight text-left pb-2 pt-5">
        Bước 1: Chọn loại hợp đồng
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-8">
        Vui lòng chọn loại hợp đồng bạn muốn soạn thảo từ các lựa chọn dưới đây.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {contractTypes.map(type => (
          <ContractTypeCard
            key={type.id}
            contractType={type}
            isSelected={selectedType === type.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}
