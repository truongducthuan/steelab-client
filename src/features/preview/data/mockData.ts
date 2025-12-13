import type { ContractPreview } from '../types'

export const sampleContract: ContractPreview = {
  id: 'contract-001',
  contractNumber: 'HD-2024-001',
  contractType: 'service',
  title: 'Hợp đồng Dịch vụ',
  status: 'draft',
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date(),
  partyA: {
    name: 'Công ty TNHH Công nghệ ABC',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    representative: 'Nguyễn Văn An',
    position: 'Giám đốc'
  },
  partyB: {
    name: 'Công ty Cổ phần XYZ',
    address: '456 Lê Lợi, Quận 3, TP.HCM',
    representative: 'Trần Thị Bình',
    position: 'Giám đốc điều hành'
  },
  content: `
    <h2 class="text-center text-lg font-bold mb-4">HỢP ĐỒNG DỊCH VỤ</h2>
    <p class="text-center font-medium mb-6">Số: HD-2024-001</p>

    <p class="italic mb-4">Hôm nay, ngày 15 tháng 01 năm 2024, tại Thành phố Hồ Chí Minh, chúng tôi gồm:</p>

    <div class="mb-4">
      <p><strong>BÊN A: CÔNG TY TNHH CÔNG NGHỆ ABC</strong></p>
      <p>Địa chỉ: 123 Nguyễn Huệ, Quận 1, TP.HCM</p>
      <p>Đại diện bởi: Nguyễn Văn An, Chức vụ: Giám đốc</p>
    </div>

    <div class="mb-4">
      <p><strong>BÊN B: CÔNG TY CỔ PHẦN XYZ</strong></p>
      <p>Địa chỉ: 456 Lê Lợi, Quận 3, TP.HCM</p>
      <p>Đại diện bởi: Trần Thị Bình, Chức vụ: Giám đốc điều hành</p>
    </div>

    <p class="mb-4">Hai bên cùng thỏa thuận ký kết hợp đồng dịch vụ với các điều khoản sau:</p>

    <div class="mb-4">
      <p><strong>ĐIỀU 1: ĐỐI TƯỢNG HỢP ĐỒNG</strong></p>
      <p>Bên A đồng ý cung cấp và Bên B đồng ý sử dụng dịch vụ Tư vấn Pháp lý Doanh nghiệp theo các yêu cầu được mô tả chi tiết trong Phụ lục 1 của Hợp đồng này.</p>
    </div>

    <div class="mb-4">
      <p><strong>ĐIỀU 2: QUYỀN VÀ NGHĨA VỤ CỦA CÁC BÊN</strong></p>

      <p class="mt-2"><strong>2.1. Quyền và nghĩa vụ của Bên A:</strong></p>
      <ul class="list-disc ml-6 mb-2">
        <li>Cung cấp dịch vụ đúng chất lượng và tiến độ đã cam kết.</li>
        <li>Yêu cầu Bên B thanh toán đầy đủ và đúng hạn.</li>
        <li>Được quyền từ chối thực hiện những yêu cầu trái pháp luật.</li>
      </ul>

      <p class="mt-2"><strong>2.2. Quyền và nghĩa vụ của Bên B:</strong></p>
      <ul class="list-disc ml-6 mb-2">
        <li>Cung cấp đầy đủ thông tin cần thiết cho Bên A.</li>
        <li>Thanh toán phí dịch vụ theo quy định tại Điều 3.</li>
        <li>Được quyền yêu cầu Bên A báo cáo tiến độ công việc.</li>
      </ul>
    </div>

    <div class="mb-4">
      <p><strong>ĐIỀU 3: PHÍ DỊCH VỤ VÀ PHƯƠNG THỨC THANH TOÁN</strong></p>
      <ul class="list-disc ml-6">
        <li>Phí dịch vụ là 50.000.000 VNĐ (Bằng chữ: Năm mươi triệu đồng).</li>
        <li>Bên B thanh toán cho Bên A bằng hình thức chuyển khoản trong vòng 15 ngày kể từ ngày ký hợp đồng.</li>
        <li>Thông tin tài khoản: Ngân hàng ABC, số TK: 123456789.</li>
      </ul>
    </div>

    <div class="mb-4">
      <p><strong>ĐIỀU 4: THỜI HẠN HỢP ĐỒNG</strong></p>
      <p>Hợp đồng có hiệu lực từ ngày ký và kéo dài trong 12 tháng. Hai bên có thể gia hạn hợp đồng bằng văn bản thỏa thuận riêng.</p>
    </div>

    <div class="mb-4">
      <p><strong>ĐIỀU 5: BẢO MẬT THÔNG TIN</strong></p>
      <p>Hai bên cam kết bảo mật mọi thông tin liên quan đến hợp đồng và hoạt động kinh doanh của bên kia. Điều khoản này vẫn có hiệu lực trong vòng 2 năm sau khi hợp đồng kết thúc.</p>
    </div>

    <div class="mb-4">
      <p><strong>ĐIỀU 6: ĐIỀU KHOẢN CHUNG</strong></p>
      <ul class="list-disc ml-6">
        <li>Hợp đồng này được lập thành 02 bản có giá trị pháp lý như nhau, mỗi bên giữ 01 bản.</li>
        <li>Mọi tranh chấp phát sinh sẽ được giải quyết thông qua thương lượng. Nếu không thương lượng được, hai bên sẽ đưa ra Tòa án nhân dân có thẩm quyền giải quyết.</li>
      </ul>
    </div>

    <div class="grid grid-cols-2 gap-8 mt-12">
      <div class="text-center">
        <p class="font-bold mb-2">ĐẠI DIỆN BÊN A</p>
        <p class="text-sm text-gray-500 mb-16">(Ký, ghi rõ họ tên, đóng dấu)</p>
        <p class="font-medium">Nguyễn Văn An</p>
      </div>
      <div class="text-center">
        <p class="font-bold mb-2">ĐẠI DIỆN BÊN B</p>
        <p class="text-sm text-gray-500 mb-16">(Ký, ghi rõ họ tên, đóng dấu)</p>
        <p class="font-medium">Trần Thị Bình</p>
      </div>
    </div>
  `
}

export const contractTemplates: Record<string, string> = {
  labor: 'Hợp đồng Lao động',
  sales: 'Hợp đồng Mua bán',
  service: 'Hợp đồng Dịch vụ',
  rental: 'Hợp đồng Thuê',
  partnership: 'Hợp đồng Hợp tác'
}
