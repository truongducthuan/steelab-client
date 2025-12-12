import type { ContractTemplate, DraftDocument } from '../types'

export const contractTemplates: ContractTemplate[] = [
  {
    id: 'tpl-1',
    name: 'Hợp đồng Lao động',
    description: 'Thỏa thuận giữa người lao động và người sử dụng lao động.',
    category: 'labor',
    icon: 'work',
    color: 'bg-blue-500',
    usageCount: 1250,
    lastUpdated: new Date('2024-01-15'),
    sections: [
      {
        id: 's1',
        title: 'Thông tin các bên',
        content: 'Điền thông tin người lao động và người sử dụng lao động...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Vị trí công việc',
        content: 'Mô tả công việc và trách nhiệm...',
        isRequired: true,
        order: 2
      },
      {
        id: 's3',
        title: 'Lương và phúc lợi',
        content: 'Chi tiết về mức lương, thưởng và các phúc lợi khác...',
        isRequired: true,
        order: 3
      }
    ]
  },
  {
    id: 'tpl-2',
    name: 'Hợp đồng Mua bán',
    description: 'Thỏa thuận mua bán tài sản hoặc hàng hóa.',
    category: 'sales',
    icon: 'shopping_cart',
    color: 'bg-green-500',
    usageCount: 980,
    lastUpdated: new Date('2024-02-01'),
    sections: [
      {
        id: 's1',
        title: 'Đối tượng mua bán',
        content: 'Mô tả chi tiết về hàng hóa/tài sản...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Giá cả và thanh toán',
        content: 'Điều khoản về giá trị và phương thức thanh toán...',
        isRequired: true,
        order: 2
      }
    ]
  },
  {
    id: 'tpl-3',
    name: 'Hợp đồng Dịch vụ',
    description: 'Thỏa thuận cung cấp dịch vụ giữa các bên.',
    category: 'service',
    icon: 'handshake',
    color: 'bg-purple-500',
    usageCount: 756,
    lastUpdated: new Date('2024-01-20'),
    sections: [
      {
        id: 's1',
        title: 'Phạm vi dịch vụ',
        content: 'Mô tả các dịch vụ sẽ được cung cấp...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Thời gian thực hiện',
        content: 'Thời hạn và tiến độ thực hiện dịch vụ...',
        isRequired: true,
        order: 2
      }
    ]
  },
  {
    id: 'tpl-4',
    name: 'Hợp đồng Thuê',
    description: 'Thỏa thuận cho thuê tài sản như nhà ở, văn phòng.',
    category: 'lease',
    icon: 'home',
    color: 'bg-orange-500',
    usageCount: 890,
    lastUpdated: new Date('2024-01-25'),
    sections: [
      {
        id: 's1',
        title: 'Thông tin tài sản cho thuê',
        content: 'Địa chỉ, diện tích, tình trạng tài sản...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Giá thuê và đặt cọc',
        content: 'Mức giá thuê hàng tháng, tiền đặt cọc...',
        isRequired: true,
        order: 2
      },
      {
        id: 's3',
        title: 'Thời hạn thuê',
        content: 'Ngày bắt đầu, kết thúc và điều kiện gia hạn...',
        isRequired: true,
        order: 3
      }
    ]
  },
  {
    id: 'tpl-5',
    name: 'Hợp đồng Hợp tác',
    description: 'Thỏa thuận hợp tác giữa hai hoặc nhiều bên.',
    category: 'partnership',
    icon: 'groups',
    color: 'bg-teal-500',
    usageCount: 542,
    lastUpdated: new Date('2024-02-05'),
    sections: [
      {
        id: 's1',
        title: 'Mục đích hợp tác',
        content: 'Mô tả mục tiêu và phạm vi hợp tác...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Quyền và nghĩa vụ',
        content: 'Quyền lợi và trách nhiệm của mỗi bên...',
        isRequired: true,
        order: 2
      }
    ]
  },
  {
    id: 'tpl-6',
    name: 'Biên bản Ghi nhớ',
    description: 'Ghi lại những thỏa thuận và điều khoản ban đầu.',
    category: 'memorandum',
    icon: 'note_alt',
    color: 'bg-cyan-500',
    usageCount: 423,
    lastUpdated: new Date('2024-01-30'),
    sections: [
      {
        id: 's1',
        title: 'Nội dung ghi nhớ',
        content: 'Các điểm chính đã thỏa thuận...',
        isRequired: true,
        order: 1
      }
    ]
  },
  {
    id: 'tpl-7',
    name: 'Thỏa thuận Bảo mật',
    description: 'Bảo vệ thông tin bí mật được chia sẻ giữa các bên.',
    category: 'nda',
    icon: 'lock',
    color: 'bg-red-500',
    usageCount: 678,
    lastUpdated: new Date('2024-02-10'),
    sections: [
      {
        id: 's1',
        title: 'Định nghĩa thông tin bảo mật',
        content: 'Các loại thông tin được coi là bảo mật...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Nghĩa vụ bảo mật',
        content: 'Cam kết không tiết lộ thông tin...',
        isRequired: true,
        order: 2
      },
      {
        id: 's3',
        title: 'Thời hạn bảo mật',
        content: 'Thời gian có hiệu lực của thỏa thuận...',
        isRequired: true,
        order: 3
      }
    ]
  },
  {
    id: 'tpl-8',
    name: 'Hợp đồng Xây dựng',
    description: 'Dành cho các dự án thi công và xây dựng công trình.',
    category: 'construction',
    icon: 'construction',
    color: 'bg-amber-500',
    usageCount: 312,
    lastUpdated: new Date('2024-02-08'),
    sections: [
      {
        id: 's1',
        title: 'Thông tin công trình',
        content: 'Địa điểm, quy mô, loại công trình...',
        isRequired: true,
        order: 1
      },
      {
        id: 's2',
        title: 'Tiến độ thi công',
        content: 'Các giai đoạn và mốc thời gian...',
        isRequired: true,
        order: 2
      },
      {
        id: 's3',
        title: 'Giá trị hợp đồng',
        content: 'Tổng giá trị và phương thức thanh toán...',
        isRequired: true,
        order: 3
      }
    ]
  }
]

export const recentDrafts: DraftDocument[] = [
  {
    id: 'draft-1',
    templateId: 'tpl-1',
    title: 'Hợp đồng lao động - Nguyễn Văn A',
    content: '',
    status: 'draft',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: 'draft-2',
    templateId: 'tpl-2',
    title: 'Hợp đồng mua bán xe ô tô',
    content: '',
    status: 'completed',
    createdAt: new Date('2024-02-08'),
    updatedAt: new Date('2024-02-09')
  },
  {
    id: 'draft-3',
    templateId: 'tpl-4',
    title: 'Hợp đồng thuê văn phòng Q1',
    content: '',
    status: 'signed',
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-07')
  }
]

export const categoryLabels: Record<string, string> = {
  labor: 'Lao động',
  sales: 'Mua bán',
  service: 'Dịch vụ',
  lease: 'Cho thuê',
  partnership: 'Hợp tác',
  memorandum: 'Ghi nhớ',
  nda: 'Bảo mật',
  construction: 'Xây dựng'
}
