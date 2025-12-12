import type { ChatConversation, ChatHistoryGroup, NavigationItem, UserProfile } from '../types'

export const navigationItems: NavigationItem[] = [
  {
    id: 'chat',
    label: 'Chat',
    icon: 'chat_bubble',
    path: '/chat'
  },
  {
    id: 'draft',
    label: 'Soạn thảo',
    icon: 'edit_document',
    path: '/draft'
  },
  {
    id: 'compare',
    label: 'So sánh',
    icon: 'compare',
    path: '/compare'
  }
]

export const mockUser: UserProfile = {
  id: '1',
  name: 'Nguyễn Văn An',
  email: 'an.nguyen@example.com'
}

const createDate = (daysAgo: number, hours = 10): Date => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hours, 0, 0, 0)
  return date
}

export const mockConversations: ChatConversation[] = [
  {
    id: '1',
    title: 'Quy định về hợp đồng lao động',
    lastMessage: 'Theo Điều 13 Bộ luật Lao động 2019...',
    timestamp: createDate(0, 14),
    isActive: true,
    messages: [
      {
        id: '1-1',
        role: 'user',
        content:
          'Cho tôi hỏi về quy định hợp đồng lao động theo luật Việt Nam? Cụ thể là các loại hợp đồng và thời hạn của chúng.',
        timestamp: createDate(0, 14)
      },
      {
        id: '1-2',
        role: 'assistant',
        content: `Theo **Bộ luật Lao động 2019**, có các loại hợp đồng lao động như sau:

## 1. Hợp đồng lao động không xác định thời hạn
Là hợp đồng mà trong đó hai bên không xác định thời hạn, thời điểm chấm dứt hiệu lực của hợp đồng.

## 2. Hợp đồng lao động xác định thời hạn
Là hợp đồng mà trong đó hai bên xác định thời hạn, thời điểm chấm dứt hiệu lực của hợp đồng trong khoảng thời gian **từ đủ 12 tháng đến 36 tháng**.

## 3. Lưu ý quan trọng
- Khi hợp đồng lao động xác định thời hạn hết hạn mà người lao động vẫn tiếp tục làm việc thì trong thời hạn **30 ngày**, hai bên phải ký kết hợp đồng lao động mới.
- Nếu không ký kết hợp đồng mới, hợp đồng đã giao kết trở thành hợp đồng không xác định thời hạn.`,
        timestamp: createDate(0, 14),
        citations: [
          {
            id: 'c1',
            title: 'Điều 20 - Bộ luật Lao động 2019',
            url: '#',
            source: 'Bộ luật Lao động 2019'
          },
          {
            id: 'c2',
            title: 'Điều 21 - Bộ luật Lao động 2019',
            url: '#',
            source: 'Bộ luật Lao động 2019'
          }
        ]
      },
      {
        id: '1-3',
        role: 'user',
        content: 'Vậy thời gian thử việc tối đa là bao lâu?',
        timestamp: createDate(0, 15)
      },
      {
        id: '1-4',
        role: 'assistant',
        content: `Theo **Điều 25 Bộ luật Lao động 2019**, thời gian thử việc được quy định như sau:

| Loại công việc | Thời gian thử việc tối đa |
|----------------|---------------------------|
| Quản lý doanh nghiệp | Không quá **180 ngày** |
| Chức danh nghề cần trình độ chuyên môn từ cao đẳng trở lên | Không quá **60 ngày** |
| Chức danh nghề cần trình độ trung cấp, công nhân kỹ thuật | Không quá **30 ngày** |
| Công việc khác | Không quá **6 ngày làm việc** |

**Lưu ý:** Thời gian thử việc chỉ được áp dụng **01 lần** đối với một công việc.`,
        timestamp: createDate(0, 15),
        citations: [
          {
            id: 'c3',
            title: 'Điều 25 - Bộ luật Lao động 2019',
            url: '#',
            source: 'Bộ luật Lao động 2019'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Thuế thu nhập cá nhân',
    lastMessage: 'Mức giảm trừ gia cảnh hiện tại...',
    timestamp: createDate(0, 9),
    messages: [
      {
        id: '2-1',
        role: 'user',
        content: 'Mức giảm trừ gia cảnh hiện nay là bao nhiêu?',
        timestamp: createDate(0, 9)
      },
      {
        id: '2-2',
        role: 'assistant',
        content: `Theo quy định hiện hành về thuế thu nhập cá nhân:

## Mức giảm trừ gia cảnh

1. **Giảm trừ cho bản thân người nộp thuế:** 11 triệu đồng/tháng (132 triệu đồng/năm)

2. **Giảm trừ cho mỗi người phụ thuộc:** 4,4 triệu đồng/tháng

## Điều kiện người phụ thuộc
- Con dưới 18 tuổi hoặc con đang học đại học, cao đẳng, trung cấp
- Vợ/chồng không có thu nhập hoặc thu nhập dưới mức chịu thuế
- Cha mẹ già trên 60 tuổi hoặc không có khả năng lao động`,
        timestamp: createDate(0, 9),
        citations: [
          {
            id: 'c4',
            title: 'Nghị quyết 954/2020/UBTVQH14',
            url: '#',
            source: 'Ủy ban Thường vụ Quốc hội'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Thành lập công ty TNHH',
    lastMessage: 'Hồ sơ thành lập công ty TNHH bao gồm...',
    timestamp: createDate(1, 16),
    messages: [
      {
        id: '3-1',
        role: 'user',
        content: 'Tôi muốn thành lập công ty TNHH 1 thành viên. Cần những gì?',
        timestamp: createDate(1, 16)
      },
      {
        id: '3-2',
        role: 'assistant',
        content: `Để thành lập công ty TNHH 1 thành viên, bạn cần chuẩn bị:

## Hồ sơ đăng ký
1. Giấy đề nghị đăng ký doanh nghiệp
2. Điều lệ công ty
3. Bản sao CCCD/Hộ chiếu của chủ sở hữu
4. Giấy chứng nhận đăng ký đầu tư (nếu là nhà đầu tư nước ngoài)

## Vốn điều lệ
- Không có quy định mức vốn điều lệ tối thiểu (trừ ngành nghề kinh doanh có điều kiện)
- Chủ sở hữu phải góp đủ vốn trong vòng **90 ngày** kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp

## Thời gian xử lý
- **3 ngày làm việc** kể từ ngày nhận đủ hồ sơ hợp lệ`,
        timestamp: createDate(1, 16),
        citations: [
          {
            id: 'c5',
            title: 'Luật Doanh nghiệp 2020',
            url: '#',
            source: 'Luật Doanh nghiệp 2020'
          }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Bảo hiểm xã hội bắt buộc',
    lastMessage: 'Mức đóng BHXH năm 2024...',
    timestamp: createDate(2, 11),
    messages: [
      {
        id: '4-1',
        role: 'user',
        content: 'Tỷ lệ đóng BHXH bắt buộc hiện nay là bao nhiêu?',
        timestamp: createDate(2, 11)
      },
      {
        id: '4-2',
        role: 'assistant',
        content: `Tỷ lệ đóng bảo hiểm xã hội bắt buộc hiện hành:

## Người lao động đóng: 10,5%
- BHXH: 8%
- BHYT: 1,5%
- BHTN: 1%

## Người sử dụng lao động đóng: 21,5%
- BHXH: 17,5%
- BHYT: 3%
- BHTN: 1%

## Tổng cộng: 32%

**Lưu ý:** Mức lương đóng BHXH tối đa bằng 20 lần mức lương cơ sở.`,
        timestamp: createDate(2, 11),
        citations: [
          {
            id: 'c6',
            title: 'Luật Bảo hiểm xã hội 2014',
            url: '#',
            source: 'Luật BHXH 2014'
          }
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'Quyền sở hữu trí tuệ',
    lastMessage: 'Đăng ký nhãn hiệu tại Việt Nam...',
    timestamp: createDate(5, 14),
    messages: [
      {
        id: '5-1',
        role: 'user',
        content: 'Làm thế nào để đăng ký nhãn hiệu?',
        timestamp: createDate(5, 14)
      },
      {
        id: '5-2',
        role: 'assistant',
        content: `Quy trình đăng ký nhãn hiệu tại Việt Nam:

## Bước 1: Tra cứu nhãn hiệu
Kiểm tra xem nhãn hiệu đã được đăng ký chưa tại Cục Sở hữu trí tuệ

## Bước 2: Chuẩn bị hồ sơ
- Tờ khai đăng ký nhãn hiệu
- Mẫu nhãn hiệu
- Danh mục hàng hóa/dịch vụ
- Giấy ủy quyền (nếu nộp qua đại diện)

## Bước 3: Nộp đơn
Nộp tại Cục Sở hữu trí tuệ hoặc qua cổng dịch vụ công

## Thời gian xử lý
- Thẩm định hình thức: **1 tháng**
- Công bố đơn: **2 tháng**
- Thẩm định nội dung: **9-12 tháng**`,
        timestamp: createDate(5, 14),
        citations: [
          {
            id: 'c7',
            title: 'Luật Sở hữu trí tuệ 2005',
            url: '#',
            source: 'Luật SHTT 2005'
          }
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'Hợp đồng mua bán bất động sản',
    lastMessage: 'Các điều khoản cần thiết trong hợp đồng...',
    timestamp: createDate(7, 10),
    messages: [
      {
        id: '6-1',
        role: 'user',
        content: 'Hợp đồng mua bán nhà đất cần những nội dung gì?',
        timestamp: createDate(7, 10)
      },
      {
        id: '6-2',
        role: 'assistant',
        content: `Hợp đồng mua bán bất động sản cần có các nội dung cơ bản sau:

## Nội dung bắt buộc
1. **Thông tin các bên:** Họ tên, CCCD, địa chỉ
2. **Thông tin BĐS:** Địa chỉ, diện tích, giấy tờ pháp lý
3. **Giá và phương thức thanh toán**
4. **Thời hạn giao nhận nhà**
5. **Quyền và nghĩa vụ các bên**
6. **Cam kết và bảo đảm**
7. **Giải quyết tranh chấp**

## Lưu ý quan trọng
- Phải **công chứng** tại tổ chức hành nghề công chứng
- Đăng ký sang tên quyền sử dụng đất trong vòng **30 ngày**`,
        timestamp: createDate(7, 10),
        citations: [
          {
            id: 'c8',
            title: 'Luật Đất đai 2024',
            url: '#',
            source: 'Luật Đất đai 2024'
          }
        ]
      }
    ]
  }
]

export const getChatHistoryGroups = (): ChatHistoryGroup[] => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const lastWeek = new Date(today)
  lastWeek.setDate(lastWeek.getDate() - 7)

  const groups: ChatHistoryGroup[] = [
    { label: 'Hôm nay', conversations: [] },
    { label: 'Hôm qua', conversations: [] },
    { label: 'Tuần trước', conversations: [] },
    { label: 'Cũ hơn', conversations: [] }
  ]

  mockConversations.forEach(conv => {
    const convDate = new Date(conv.timestamp)
    convDate.setHours(0, 0, 0, 0)

    if (convDate.getTime() === today.getTime()) {
      groups[0].conversations.push(conv)
    } else if (convDate.getTime() === yesterday.getTime()) {
      groups[1].conversations.push(conv)
    } else if (convDate >= lastWeek) {
      groups[2].conversations.push(conv)
    } else {
      groups[3].conversations.push(conv)
    }
  })

  return groups.filter(g => g.conversations.length > 0)
}
