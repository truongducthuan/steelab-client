import type { ComparisonResult, ComparisonHistoryItem, ContractDocument } from '../types'

const createDate = (daysAgo: number): Date => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date
}

export const mockOriginalDocument: ContractDocument = {
  id: 'doc-1',
  fileName: 'hop-dong-mua-ban-v1.docx',
  title: 'Hợp đồng mua bán bất động sản',
  uploadedAt: createDate(2),
  clauses: [
    {
      id: 'clause-1',
      title: 'Điều 1',
      segments: [
        { text: 'Bên A đồng ý bán và Bên B đồng ý mua ' },
        { text: 'căn nhà', changeType: 'removed' },
        { text: ' tại địa chỉ 123 Đường ABC, Phường XYZ, Quận 1, TP. HCM.' }
      ]
    },
    {
      id: 'clause-2',
      title: 'Điều 2',
      segments: [
        { text: 'Giá trị hợp đồng là ' },
        {
          text: '5.000.000.000 VNĐ (Năm tỷ đồng chẵn).',
          changeType: 'modified'
        }
      ]
    },
    {
      id: 'clause-3',
      title: 'Điều 3',
      segments: [
        { text: 'Bên B sẽ thanh toán cho Bên A thành ' },
        {
          text: 'hai đợt. Đợt 1 là 50% ngay sau khi ký hợp đồng. Đợt 2 là 50% còn lại trong vòng 30 ngày.',
          changeType: 'modified'
        }
      ]
    },
    {
      id: 'clause-4',
      title: 'Điều 4',
      segments: [{ text: 'Hợp đồng này có hiệu lực kể từ ngày ký.' }]
    }
  ]
}

export const mockModifiedDocument: ContractDocument = {
  id: 'doc-2',
  fileName: 'hop-dong-mua-ban-v2-edited.docx',
  title: 'Hợp đồng mua bán bất động sản (Đã sửa)',
  uploadedAt: createDate(0),
  clauses: [
    {
      id: 'clause-1',
      title: 'Điều 1',
      segments: [
        { text: 'Bên A đồng ý bán và Bên B đồng ý mua ' },
        { text: 'căn nhà và đất', changeType: 'added' },
        { text: ' tại địa chỉ 123 Đường ABC, Phường XYZ, Quận 1, TP. HCM.' }
      ]
    },
    {
      id: 'clause-2',
      title: 'Điều 2',
      segments: [
        { text: 'Giá trị hợp đồng là ' },
        {
          text: '5.200.000.000 VNĐ (Năm tỷ hai trăm triệu đồng chẵn).',
          changeType: 'modified'
        }
      ]
    },
    {
      id: 'clause-3',
      title: 'Điều 3',
      segments: [
        { text: 'Bên B sẽ thanh toán cho Bên A thành ' },
        {
          text: 'ba đợt. Đợt 1 là 30% ngay sau khi ký hợp đồng. Đợt 2 là 40% sau 15 ngày. Đợt 3 là 30% còn lại trong vòng 45 ngày.',
          changeType: 'modified'
        }
      ]
    },
    {
      id: 'clause-4',
      title: 'Điều 4',
      segments: [{ text: 'Hợp đồng này có hiệu lực kể từ ngày ký.' }]
    },
    {
      id: 'clause-5',
      title: 'Điều 5',
      segments: [
        {
          text: 'Mọi tranh chấp sẽ được giải quyết tại Tòa án Nhân dân TP. HCM.',
          changeType: 'added'
        }
      ]
    }
  ]
}

export const mockComparisonResult: ComparisonResult = {
  id: 'compare-1',
  title: 'So sánh hợp đồng mua bán BĐS',
  originalDocument: mockOriginalDocument,
  modifiedDocument: mockModifiedDocument,
  changes: [
    {
      id: 'change-1',
      type: 'modified',
      clauseId: 'clause-1',
      originalText: 'căn nhà',
      modifiedText: 'căn nhà và đất',
      description: 'Thêm "đất" vào đối tượng mua bán'
    },
    {
      id: 'change-2',
      type: 'modified',
      clauseId: 'clause-2',
      originalText: '5.000.000.000 VNĐ (Năm tỷ đồng chẵn)',
      modifiedText: '5.200.000.000 VNĐ (Năm tỷ hai trăm triệu đồng chẵn)',
      description: 'Tăng giá trị hợp đồng thêm 200 triệu'
    },
    {
      id: 'change-3',
      type: 'modified',
      clauseId: 'clause-3',
      originalText:
        'hai đợt. Đợt 1 là 50% ngay sau khi ký hợp đồng. Đợt 2 là 50% còn lại trong vòng 30 ngày.',
      modifiedText:
        'ba đợt. Đợt 1 là 30% ngay sau khi ký hợp đồng. Đợt 2 là 40% sau 15 ngày. Đợt 3 là 30% còn lại trong vòng 45 ngày.',
      description: 'Thay đổi phương thức thanh toán từ 2 đợt thành 3 đợt'
    },
    {
      id: 'change-4',
      type: 'added',
      clauseId: 'clause-5',
      modifiedText: 'Mọi tranh chấp sẽ được giải quyết tại Tòa án Nhân dân TP. HCM.',
      description: 'Thêm điều khoản giải quyết tranh chấp'
    }
  ],
  summary: {
    added: 1,
    removed: 0,
    modified: 3
  },
  createdAt: createDate(0)
}

// Additional mock comparisons for history
export const mockComparisonHistory: ComparisonHistoryItem[] = [
  {
    id: 'compare-1',
    title: 'Hợp đồng mua bán BĐS',
    originalFileName: 'hop-dong-mua-ban-v1.docx',
    modifiedFileName: 'hop-dong-mua-ban-v2-edited.docx',
    totalChanges: 4,
    createdAt: createDate(0)
  },
  {
    id: 'compare-2',
    title: 'Hợp đồng lao động',
    originalFileName: 'hop-dong-lao-dong-mau.docx',
    modifiedFileName: 'hop-dong-lao-dong-final.docx',
    totalChanges: 7,
    createdAt: createDate(1)
  },
  {
    id: 'compare-3',
    title: 'Hợp đồng thuê văn phòng',
    originalFileName: 'hop-dong-thue-vp-v1.docx',
    modifiedFileName: 'hop-dong-thue-vp-v2.docx',
    totalChanges: 5,
    createdAt: createDate(3)
  },
  {
    id: 'compare-4',
    title: 'Hợp đồng dịch vụ',
    originalFileName: 'hop-dong-dich-vu-draft.docx',
    modifiedFileName: 'hop-dong-dich-vu-approved.docx',
    totalChanges: 12,
    createdAt: createDate(5)
  }
]

// Mock data for labor contract comparison
export const mockLaborContractOriginal: ContractDocument = {
  id: 'labor-doc-1',
  fileName: 'hop-dong-lao-dong-mau.docx',
  title: 'Hợp đồng lao động',
  uploadedAt: createDate(3),
  clauses: [
    {
      id: 'labor-1',
      title: 'Điều 1: Công việc và địa điểm làm việc',
      segments: [
        { text: 'Người lao động được tuyển dụng vào vị trí ' },
        { text: 'Nhân viên kinh doanh', changeType: 'modified' },
        { text: ' tại trụ sở chính của Công ty.' }
      ]
    },
    {
      id: 'labor-2',
      title: 'Điều 2: Thời hạn hợp đồng',
      segments: [
        { text: 'Hợp đồng lao động có thời hạn ' },
        { text: '12 tháng', changeType: 'modified' },
        { text: ', kể từ ngày ' },
        { text: '01/01/2024', changeType: 'modified' },
        { text: ' đến ngày ' },
        { text: '31/12/2024', changeType: 'modified' },
        { text: '.' }
      ]
    },
    {
      id: 'labor-3',
      title: 'Điều 3: Mức lương và phụ cấp',
      segments: [
        { text: 'Mức lương cơ bản: ' },
        { text: '15.000.000 VNĐ/tháng', changeType: 'modified' },
        { text: '. Phụ cấp ăn trưa: 500.000 VNĐ/tháng.' }
      ]
    },
    {
      id: 'labor-4',
      title: 'Điều 4: Thời giờ làm việc',
      segments: [{ text: 'Thời gian làm việc: 8 giờ/ngày, từ Thứ Hai đến Thứ Sáu.' }]
    }
  ]
}

export const mockLaborContractModified: ContractDocument = {
  id: 'labor-doc-2',
  fileName: 'hop-dong-lao-dong-final.docx',
  title: 'Hợp đồng lao động (Đã duyệt)',
  uploadedAt: createDate(1),
  clauses: [
    {
      id: 'labor-1',
      title: 'Điều 1: Công việc và địa điểm làm việc',
      segments: [
        { text: 'Người lao động được tuyển dụng vào vị trí ' },
        { text: 'Trưởng nhóm kinh doanh', changeType: 'modified' },
        { text: ' tại trụ sở chính của Công ty.' }
      ]
    },
    {
      id: 'labor-2',
      title: 'Điều 2: Thời hạn hợp đồng',
      segments: [
        { text: 'Hợp đồng lao động có thời hạn ' },
        { text: '24 tháng', changeType: 'modified' },
        { text: ', kể từ ngày ' },
        { text: '01/02/2024', changeType: 'modified' },
        { text: ' đến ngày ' },
        { text: '31/01/2026', changeType: 'modified' },
        { text: '.' }
      ]
    },
    {
      id: 'labor-3',
      title: 'Điều 3: Mức lương và phụ cấp',
      segments: [
        { text: 'Mức lương cơ bản: ' },
        { text: '22.000.000 VNĐ/tháng', changeType: 'modified' },
        { text: '. Phụ cấp ăn trưa: 500.000 VNĐ/tháng.' }
      ]
    },
    {
      id: 'labor-4',
      title: 'Điều 4: Thời giờ làm việc',
      segments: [{ text: 'Thời gian làm việc: 8 giờ/ngày, từ Thứ Hai đến Thứ Sáu.' }]
    },
    {
      id: 'labor-5',
      title: 'Điều 5: Thưởng và phúc lợi',
      segments: [
        {
          text: 'Người lao động được hưởng thưởng KPI theo quy định của Công ty. Thưởng Tết: 1 tháng lương.',
          changeType: 'added'
        }
      ]
    },
    {
      id: 'labor-6',
      title: 'Điều 6: Bảo hiểm',
      segments: [
        {
          text: 'Công ty đóng đầy đủ BHXH, BHYT, BHTN theo quy định pháp luật. Bổ sung bảo hiểm sức khỏe PVI Care.',
          changeType: 'added'
        }
      ]
    }
  ]
}

export const mockLaborComparison: ComparisonResult = {
  id: 'compare-2',
  title: 'So sánh hợp đồng lao động',
  originalDocument: mockLaborContractOriginal,
  modifiedDocument: mockLaborContractModified,
  changes: [
    {
      id: 'lc-1',
      type: 'modified',
      clauseId: 'labor-1',
      originalText: 'Nhân viên kinh doanh',
      modifiedText: 'Trưởng nhóm kinh doanh',
      description: 'Thay đổi vị trí công việc'
    },
    {
      id: 'lc-2',
      type: 'modified',
      clauseId: 'labor-2',
      originalText: '12 tháng, từ 01/01/2024 đến 31/12/2024',
      modifiedText: '24 tháng, từ 01/02/2024 đến 31/01/2026',
      description: 'Tăng thời hạn hợp đồng'
    },
    {
      id: 'lc-3',
      type: 'modified',
      clauseId: 'labor-3',
      originalText: '15.000.000 VNĐ/tháng',
      modifiedText: '22.000.000 VNĐ/tháng',
      description: 'Tăng mức lương cơ bản'
    },
    {
      id: 'lc-4',
      type: 'added',
      clauseId: 'labor-5',
      modifiedText: 'Điều khoản thưởng và phúc lợi',
      description: 'Thêm điều khoản về thưởng KPI và thưởng Tết'
    },
    {
      id: 'lc-5',
      type: 'added',
      clauseId: 'labor-6',
      modifiedText: 'Điều khoản bảo hiểm',
      description: 'Thêm bảo hiểm sức khỏe PVI Care'
    }
  ],
  summary: {
    added: 2,
    removed: 0,
    modified: 3
  },
  createdAt: createDate(1)
}

export const getComparisonById = (id: string): ComparisonResult | null => {
  if (id === 'compare-1') return mockComparisonResult
  if (id === 'compare-2') return mockLaborComparison
  return mockComparisonResult // Default
}
