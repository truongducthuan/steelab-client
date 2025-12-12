import type { ContractType, FormField, FormSection, WizardStep, ContractFormData } from '../types'

export const contractTypes: ContractType[] = [
  {
    id: 'labor',
    name: 'Hợp đồng Lao động',
    description: 'Tạo hợp đồng cho nhân viên.',
    icon: 'work'
  },
  {
    id: 'sales',
    name: 'Hợp đồng Mua bán',
    description: 'Soạn thảo hợp đồng mua bán hàng hoá.',
    icon: 'shopping_cart'
  },
  {
    id: 'service',
    name: 'Hợp đồng Dịch vụ',
    description: 'Thỏa thuận cung cấp dịch vụ.',
    icon: 'design_services'
  },
  {
    id: 'rental',
    name: 'Hợp đồng Thuê',
    description: 'Cho thuê mặt bằng, tài sản.',
    icon: 'real_estate_agent'
  },
  {
    id: 'partnership',
    name: 'Hợp đồng Hợp tác',
    description: 'Thỏa thuận hợp tác kinh doanh.',
    icon: 'handshake'
  }
]

export const wizardSteps: WizardStep[] = [
  {
    step: 1,
    title: 'Chọn loại hợp đồng',
    description: 'Vui lòng chọn loại hợp đồng bạn muốn soạn thảo từ các lựa chọn dưới đây.'
  },
  {
    step: 2,
    title: 'Nhập thông tin',
    description: 'Điền đầy đủ thông tin các bên và các điều khoản của hợp đồng.'
  },
  {
    step: 3,
    title: 'Xem và xuất hợp đồng',
    description: 'Xem lại nội dung hợp đồng và xuất ra file Word hoặc PDF.'
  }
]

export const formSections: FormSection[] = [
  {
    id: 'partyA',
    title: 'Thông tin Bên A (Người sử dụng lao động)',
    description: 'Nhập thông tin công ty/tổ chức tuyển dụng'
  },
  {
    id: 'partyB',
    title: 'Thông tin Bên B (Người lao động)',
    description: 'Nhập thông tin cá nhân của người lao động'
  },
  {
    id: 'contract',
    title: 'Thông tin Hợp đồng',
    description: 'Các điều khoản chính của hợp đồng'
  },
  {
    id: 'salary',
    title: 'Lương và Phúc lợi',
    description: 'Thông tin về lương, phụ cấp và các quyền lợi khác'
  }
]

export const laborContractFields: FormField[] = [
  // Party A Fields
  {
    id: 'partyAName',
    label: 'Tên công ty/tổ chức',
    type: 'text',
    placeholder: 'VD: Công ty TNHH ABC',
    required: true,
    section: 'partyA'
  },
  {
    id: 'partyARepresentative',
    label: 'Người đại diện',
    type: 'text',
    placeholder: 'Họ và tên người đại diện',
    required: true,
    section: 'partyA'
  },
  {
    id: 'partyAPosition',
    label: 'Chức vụ',
    type: 'text',
    placeholder: 'VD: Giám đốc',
    required: true,
    section: 'partyA'
  },
  {
    id: 'partyAAddress',
    label: 'Địa chỉ',
    type: 'text',
    placeholder: 'Địa chỉ trụ sở chính',
    required: true,
    section: 'partyA'
  },
  {
    id: 'partyAPhone',
    label: 'Số điện thoại',
    type: 'text',
    placeholder: '0123 456 789',
    required: false,
    section: 'partyA'
  },
  {
    id: 'partyATaxCode',
    label: 'Mã số thuế',
    type: 'text',
    placeholder: 'Mã số thuế doanh nghiệp',
    required: true,
    section: 'partyA'
  },

  // Party B Fields
  {
    id: 'partyBName',
    label: 'Họ và tên',
    type: 'text',
    placeholder: 'Họ và tên người lao động',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBBirthDate',
    label: 'Ngày sinh',
    type: 'date',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBIdNumber',
    label: 'Số CCCD/CMND',
    type: 'text',
    placeholder: 'Số căn cước công dân',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBIdDate',
    label: 'Ngày cấp',
    type: 'date',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBIdPlace',
    label: 'Nơi cấp',
    type: 'text',
    placeholder: 'VD: Cục Cảnh sát QLHC về TTXH',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBAddress',
    label: 'Địa chỉ thường trú',
    type: 'text',
    placeholder: 'Địa chỉ theo hộ khẩu',
    required: true,
    section: 'partyB'
  },
  {
    id: 'partyBPhone',
    label: 'Số điện thoại',
    type: 'text',
    placeholder: '0123 456 789',
    required: false,
    section: 'partyB'
  },

  // Contract Details
  {
    id: 'position',
    label: 'Vị trí công việc',
    type: 'text',
    placeholder: 'VD: Nhân viên kinh doanh',
    required: true,
    section: 'contract'
  },
  {
    id: 'department',
    label: 'Phòng ban',
    type: 'text',
    placeholder: 'VD: Phòng Kinh doanh',
    required: false,
    section: 'contract'
  },
  {
    id: 'workLocation',
    label: 'Địa điểm làm việc',
    type: 'text',
    placeholder: 'Địa chỉ nơi làm việc',
    required: true,
    section: 'contract'
  },
  {
    id: 'contractDuration',
    label: 'Loại hợp đồng',
    type: 'select',
    required: true,
    section: 'contract',
    options: [
      { value: 'indefinite', label: 'Không xác định thời hạn' },
      { value: '36months', label: 'Xác định thời hạn 36 tháng' },
      { value: '12months', label: 'Xác định thời hạn 12 tháng' },
      { value: 'seasonal', label: 'Hợp đồng theo mùa vụ' }
    ]
  },
  {
    id: 'startDate',
    label: 'Ngày bắt đầu',
    type: 'date',
    required: true,
    section: 'contract'
  },
  {
    id: 'endDate',
    label: 'Ngày kết thúc',
    type: 'date',
    required: false,
    section: 'contract'
  },
  {
    id: 'probationPeriod',
    label: 'Thời gian thử việc',
    type: 'select',
    required: true,
    section: 'contract',
    options: [
      { value: '0', label: 'Không có thử việc' },
      { value: '30', label: '30 ngày' },
      { value: '60', label: '60 ngày' }
    ]
  },

  // Salary & Benefits
  {
    id: 'baseSalary',
    label: 'Lương cơ bản',
    type: 'text',
    placeholder: 'VD: 15,000,000',
    required: true,
    section: 'salary'
  },
  {
    id: 'allowance',
    label: 'Phụ cấp',
    type: 'text',
    placeholder: 'VD: 2,000,000',
    required: false,
    section: 'salary'
  },
  {
    id: 'paymentMethod',
    label: 'Hình thức thanh toán',
    type: 'select',
    required: true,
    section: 'salary',
    options: [
      { value: 'bank', label: 'Chuyển khoản ngân hàng' },
      { value: 'cash', label: 'Tiền mặt' }
    ]
  },
  {
    id: 'paymentDate',
    label: 'Ngày trả lương',
    type: 'select',
    required: true,
    section: 'salary',
    options: [
      { value: '5', label: 'Ngày 5 hàng tháng' },
      { value: '10', label: 'Ngày 10 hàng tháng' },
      { value: '15', label: 'Ngày 15 hàng tháng' },
      { value: 'end', label: 'Cuối tháng' }
    ]
  },
  {
    id: 'workingHours',
    label: 'Thời gian làm việc',
    type: 'select',
    required: true,
    section: 'salary',
    options: [
      { value: '8h', label: '8 giờ/ngày, 5 ngày/tuần' },
      { value: '8h6d', label: '8 giờ/ngày, 6 ngày/tuần' },
      { value: 'flexible', label: 'Giờ giấc linh hoạt' }
    ]
  },
  {
    id: 'insuranceRate',
    label: 'Đóng BHXH',
    type: 'select',
    required: true,
    section: 'salary',
    options: [
      { value: 'full', label: 'Theo lương thực tế' },
      { value: 'min', label: 'Theo lương cơ sở' }
    ]
  }
]

export const initialFormData: ContractFormData = {
  partyAName: '',
  partyARepresentative: '',
  partyAPosition: '',
  partyAAddress: '',
  partyAPhone: '',
  partyATaxCode: '',
  partyBName: '',
  partyBBirthDate: '',
  partyBIdNumber: '',
  partyBIdDate: '',
  partyBIdPlace: '',
  partyBAddress: '',
  partyBPhone: '',
  position: '',
  department: '',
  workLocation: '',
  contractDuration: '',
  startDate: '',
  endDate: '',
  probationPeriod: '',
  baseSalary: '',
  allowance: '',
  paymentMethod: '',
  paymentDate: '',
  workingHours: '',
  insuranceRate: ''
}

// Sample filled data for demo
export const sampleFormData: ContractFormData = {
  partyAName: 'Công ty TNHH Công nghệ ABC',
  partyARepresentative: 'Nguyễn Văn An',
  partyAPosition: 'Giám đốc',
  partyAAddress: '123 Nguyễn Huệ, Quận 1, TP.HCM',
  partyAPhone: '028 1234 5678',
  partyATaxCode: '0123456789',
  partyBName: 'Trần Thị Bình',
  partyBBirthDate: '1995-05-15',
  partyBIdNumber: '079195012345',
  partyBIdDate: '2020-01-10',
  partyBIdPlace: 'Cục Cảnh sát QLHC về TTXH',
  partyBAddress: '456 Lê Lợi, Quận 3, TP.HCM',
  partyBPhone: '0901 234 567',
  position: 'Nhân viên Phát triển Phần mềm',
  department: 'Phòng Công nghệ',
  workLocation: '123 Nguyễn Huệ, Quận 1, TP.HCM',
  contractDuration: '12months',
  startDate: '2024-01-15',
  endDate: '2025-01-14',
  probationPeriod: '60',
  baseSalary: '20,000,000',
  allowance: '3,000,000',
  paymentMethod: 'bank',
  paymentDate: '5',
  workingHours: '8h',
  insuranceRate: 'full'
}
