import type { ContractType, ContractFormData, ContractTypeId } from '../types'
import { contractTypes, laborContractFields, formSections } from '../data/mockData'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const editorApi = {
  // Get available contract types
  async getContractTypes(): Promise<ContractType[]> {
    await delay(300)
    return contractTypes
  },

  // Get form fields for a contract type
  async getFormFields(_contractTypeId: ContractTypeId) {
    await delay(200)
    // For now, all types use labor contract fields
    // In real app, different contract types would have different fields
    return {
      sections: formSections,
      fields: laborContractFields
    }
  },

  // Generate contract content
  async generateContract(
    contractTypeId: ContractTypeId,
    formData: ContractFormData
  ): Promise<string> {
    await delay(1500) // Simulate AI generation time

    const contractTypeMap: Record<ContractTypeId, string> = {
      labor: 'LAO ĐỘNG',
      sales: 'MUA BÁN',
      service: 'DỊCH VỤ',
      rental: 'THUÊ',
      partnership: 'HỢP TÁC KINH DOANH'
    }

    const contractDurationMap: Record<string, string> = {
      indefinite: 'không xác định thời hạn',
      '36months': 'xác định thời hạn 36 tháng',
      '12months': 'xác định thời hạn 12 tháng',
      seasonal: 'theo mùa vụ'
    }

    const paymentMethodMap: Record<string, string> = {
      bank: 'chuyển khoản ngân hàng',
      cash: 'tiền mặt'
    }

    const workingHoursMap: Record<string, string> = {
      '8h': '8 giờ/ngày, từ Thứ Hai đến Thứ Sáu',
      '8h6d': '8 giờ/ngày, từ Thứ Hai đến Thứ Bảy',
      flexible: 'linh hoạt theo quy định công ty'
    }

    // Generate contract HTML content
    const contractContent = `
      <div class="contract-document">
        <div class="text-center mb-8">
          <p class="text-sm text-gray-600">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
          <p class="font-semibold">Độc lập - Tự do - Hạnh phúc</p>
          <p class="text-sm text-gray-600 mt-2">---oOo---</p>
        </div>

        <h1 class="text-2xl font-bold text-center mb-8">
          HỢP ĐỒNG ${contractTypeMap[contractTypeId]}
        </h1>

        <p class="mb-4 italic">
          Hôm nay, ngày ${new Date().toLocaleDateString('vi-VN')}, tại ${formData.partyAAddress || '[Địa chỉ]'}
        </p>

        <p class="mb-4">
          Chúng tôi gồm có:
        </p>

        <div class="mb-6">
          <h3 class="font-bold mb-2">BÊN A: NGƯỜI SỬ DỤNG LAO ĐỘNG</h3>
          <table class="w-full">
            <tr>
              <td class="py-1 w-1/3">Tên đơn vị:</td>
              <td class="py-1 font-medium">${formData.partyAName || '[Tên công ty]'}</td>
            </tr>
            <tr>
              <td class="py-1">Địa chỉ:</td>
              <td class="py-1">${formData.partyAAddress || '[Địa chỉ]'}</td>
            </tr>
            <tr>
              <td class="py-1">Điện thoại:</td>
              <td class="py-1">${formData.partyAPhone || '[Số điện thoại]'}</td>
            </tr>
            <tr>
              <td class="py-1">Mã số thuế:</td>
              <td class="py-1">${formData.partyATaxCode || '[Mã số thuế]'}</td>
            </tr>
            <tr>
              <td class="py-1">Đại diện bởi:</td>
              <td class="py-1">${formData.partyARepresentative || '[Người đại diện]'} - Chức vụ: ${formData.partyAPosition || '[Chức vụ]'}</td>
            </tr>
          </table>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">BÊN B: NGƯỜI LAO ĐỘNG</h3>
          <table class="w-full">
            <tr>
              <td class="py-1 w-1/3">Họ và tên:</td>
              <td class="py-1 font-medium">${formData.partyBName || '[Họ tên]'}</td>
            </tr>
            <tr>
              <td class="py-1">Ngày sinh:</td>
              <td class="py-1">${formData.partyBBirthDate ? new Date(formData.partyBBirthDate).toLocaleDateString('vi-VN') : '[Ngày sinh]'}</td>
            </tr>
            <tr>
              <td class="py-1">Số CCCD/CMND:</td>
              <td class="py-1">${formData.partyBIdNumber || '[Số CCCD]'}</td>
            </tr>
            <tr>
              <td class="py-1">Ngày cấp:</td>
              <td class="py-1">${formData.partyBIdDate ? new Date(formData.partyBIdDate).toLocaleDateString('vi-VN') : '[Ngày cấp]'}</td>
            </tr>
            <tr>
              <td class="py-1">Nơi cấp:</td>
              <td class="py-1">${formData.partyBIdPlace || '[Nơi cấp]'}</td>
            </tr>
            <tr>
              <td class="py-1">Địa chỉ thường trú:</td>
              <td class="py-1">${formData.partyBAddress || '[Địa chỉ]'}</td>
            </tr>
            <tr>
              <td class="py-1">Điện thoại:</td>
              <td class="py-1">${formData.partyBPhone || '[Số điện thoại]'}</td>
            </tr>
          </table>
        </div>

        <p class="mb-4">
          Hai bên cùng thỏa thuận ký kết hợp đồng lao động và cam kết thực hiện đúng những điều khoản sau đây:
        </p>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 1: CÔNG VIỆC VÀ ĐỊA ĐIỂM LÀM VIỆC</h3>
          <p class="mb-2">1. Loại hợp đồng: Hợp đồng lao động ${contractDurationMap[formData.contractDuration] || '[Loại hợp đồng]'}</p>
          <p class="mb-2">2. Vị trí công việc: ${formData.position || '[Vị trí]'}${formData.department ? ` - ${formData.department}` : ''}</p>
          <p class="mb-2">3. Địa điểm làm việc: ${formData.workLocation || '[Địa điểm]'}</p>
          <p class="mb-2">4. Thời hạn hợp đồng: Từ ngày ${formData.startDate ? new Date(formData.startDate).toLocaleDateString('vi-VN') : '[Ngày bắt đầu]'}${formData.endDate ? ` đến ngày ${new Date(formData.endDate).toLocaleDateString('vi-VN')}` : ''}</p>
          ${formData.probationPeriod && formData.probationPeriod !== '0' ? `<p class="mb-2">5. Thời gian thử việc: ${formData.probationPeriod} ngày</p>` : ''}
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 2: CHẾ ĐỘ LÀM VIỆC</h3>
          <p class="mb-2">1. Thời gian làm việc: ${workingHoursMap[formData.workingHours] || '[Thời gian làm việc]'}</p>
          <p class="mb-2">2. Được cấp phát những dụng cụ làm việc theo quy định của công ty</p>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 3: LƯƠNG VÀ PHỤ CẤP</h3>
          <p class="mb-2">1. Lương cơ bản: ${formData.baseSalary || '[Mức lương]'} VNĐ/tháng</p>
          ${formData.allowance ? `<p class="mb-2">2. Phụ cấp: ${formData.allowance} VNĐ/tháng</p>` : ''}
          <p class="mb-2">${formData.allowance ? '3' : '2'}. Hình thức thanh toán: ${paymentMethodMap[formData.paymentMethod] || '[Hình thức thanh toán]'}</p>
          <p class="mb-2">${formData.allowance ? '4' : '3'}. Ngày trả lương: Ngày ${formData.paymentDate || '[Ngày]'} hàng tháng</p>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 4: BẢO HIỂM XÃ HỘI VÀ BẢO HIỂM Y TẾ</h3>
          <p class="mb-2">Người lao động được đóng bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp theo quy định của pháp luật.</p>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 5: QUYỀN VÀ NGHĨA VỤ CỦA NGƯỜI LAO ĐỘNG</h3>
          <p class="mb-2"><strong>5.1. Quyền của người lao động:</strong></p>
          <ul class="list-disc ml-6 mb-2">
            <li>Được hưởng các quyền lợi theo quy định của pháp luật lao động</li>
            <li>Được nghỉ lễ, tết, phép năm theo quy định</li>
            <li>Được tham gia các hoạt động của công ty</li>
          </ul>
          <p class="mb-2"><strong>5.2. Nghĩa vụ của người lao động:</strong></p>
          <ul class="list-disc ml-6">
            <li>Hoàn thành công việc được giao</li>
            <li>Chấp hành nội quy, quy chế của công ty</li>
            <li>Bảo mật thông tin của công ty</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 6: QUYỀN VÀ NGHĨA VỤ CỦA NGƯỜI SỬ DỤNG LAO ĐỘNG</h3>
          <p class="mb-2"><strong>6.1. Quyền của người sử dụng lao động:</strong></p>
          <ul class="list-disc ml-6 mb-2">
            <li>Điều hành, phân công công việc cho người lao động</li>
            <li>Khen thưởng và xử lý vi phạm theo quy định</li>
          </ul>
          <p class="mb-2"><strong>6.2. Nghĩa vụ của người sử dụng lao động:</strong></p>
          <ul class="list-disc ml-6">
            <li>Thanh toán đầy đủ, đúng hạn các chế độ cho người lao động</li>
            <li>Tạo điều kiện làm việc thuận lợi</li>
            <li>Thực hiện đúng các cam kết trong hợp đồng</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-bold mb-2">ĐIỀU 7: ĐIỀU KHOẢN THI HÀNH</h3>
          <p class="mb-2">1. Hợp đồng này có hiệu lực kể từ ngày ${formData.startDate ? new Date(formData.startDate).toLocaleDateString('vi-VN') : '[Ngày ký]'}</p>
          <p class="mb-2">2. Hợp đồng này được lập thành 02 bản có giá trị pháp lý như nhau, mỗi bên giữ 01 bản.</p>
          <p class="mb-2">3. Khi hai bên ký kết phụ lục hợp đồng thì nội dung của phụ lục hợp đồng cũng có giá trị như các nội dung của bản hợp đồng này.</p>
        </div>

        <div class="grid grid-cols-2 gap-8 mt-12">
          <div class="text-center">
            <p class="font-bold mb-2">ĐẠI DIỆN BÊN A</p>
            <p class="text-sm text-gray-500 mb-16">(Ký, ghi rõ họ tên, đóng dấu)</p>
            <p class="font-medium">${formData.partyARepresentative || '[Họ tên]'}</p>
          </div>
          <div class="text-center">
            <p class="font-bold mb-2">BÊN B</p>
            <p class="text-sm text-gray-500 mb-16">(Ký, ghi rõ họ tên)</p>
            <p class="font-medium">${formData.partyBName || '[Họ tên]'}</p>
          </div>
        </div>
      </div>
    `

    return contractContent
  },

  // Export contract to file
  async exportContract(
    format: 'pdf' | 'docx',
    _content: string
  ): Promise<{ success: boolean; message: string }> {
    await delay(1000)
    // In real app, this would generate and download the file
    return {
      success: true,
      message: `Đã xuất hợp đồng thành công dưới dạng ${format.toUpperCase()}`
    }
  },

  // Save draft
  async saveDraft(
    _contractTypeId: ContractTypeId,
    _formData: ContractFormData
  ): Promise<{ success: boolean; draftId: string }> {
    await delay(500)
    return {
      success: true,
      draftId: `draft-${Date.now()}`
    }
  }
}
