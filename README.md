# Legal AI - Trợ lý Pháp lý Thông minh

Legal AI là ứng dụng desktop và web hỗ trợ doanh nghiệp Việt Nam trong việc soạn thảo, quản lý và so sánh các văn bản pháp lý. Ứng dụng sử dụng trí tuệ nhân tạo để tự động hóa quy trình tạo hợp đồng và cung cấp tư vấn pháp lý.

## Tính năng chính

- **Chat Pháp lý**: Trò chuyện với AI để được tư vấn các vấn đề pháp lý
- **Thư viện Mẫu Hợp đồng**: Kho mẫu hợp đồng phong phú (Lao động, Mua bán, Dịch vụ, Thuê, Hợp tác...)
- **Soạn thảo Hợp đồng**: Wizard 3 bước để tạo hợp đồng tự động với AI
- **Xem trước & Xuất file**: Xem trước hợp đồng và xuất ra PDF/Word
- **So sánh Hợp đồng**: So sánh 2 phiên bản hợp đồng, highlight các thay đổi
- **Cài đặt**: Tùy chỉnh ngôn ngữ, giao diện sáng/tối, thông báo

## Công nghệ sử dụng

### Frontend
| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| React | 18.x | UI Library |
| TypeScript | 5.x | Type-safe JavaScript |
| Vite | 5.x | Build tool & Dev server |
| TailwindCSS | 3.x | Utility-first CSS |
| React Router | 6.x | Client-side routing |

### Desktop
| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| Electron | 28.x | Cross-platform desktop |
| electron-vite | 2.x | Electron + Vite integration |

### Development Tools
| Công nghệ | Mục đích |
|-----------|----------|
| ESLint | Code linting |
| Prettier | Code formatting |
| Husky | Git hooks |

## Cấu trúc dự án

```
steelab/client/
├── electron/                    # Electron main & preload
│   ├── main/
│   │   └── index.ts            # Main process
│   └── preload/
│       └── index.ts            # Preload script
├── src/
│   ├── components/             # Shared components
│   │   └── layout/
│   │       └── Sidebar.tsx     # Navigation sidebar
│   ├── features/               # Feature-based modules
│   │   ├── chat/               # Chat pháp lý
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── compare/            # So sánh hợp đồng
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── draft/              # Thư viện mẫu
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── editor/             # Soạn thảo hợp đồng
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── preview/            # Xem trước hợp đồng
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   └── settings/           # Cài đặt
│   │       ├── api/
│   │       ├── components/
│   │       ├── data/
│   │       ├── hooks/
│   │       └── types/
│   ├── layouts/                # Page layouts
│   │   ├── ChatLayout.tsx
│   │   ├── CompareLayout.tsx
│   │   ├── DraftLayout.tsx
│   │   ├── EditorLayout.tsx
│   │   ├── PreviewLayout.tsx
│   │   └── SettingsLayout.tsx
│   ├── App.tsx                 # Root component & routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── electron.vite.config.ts     # Electron-vite config
├── tailwind.config.js          # Tailwind config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies
```

### Kiến trúc Feature-based

Mỗi feature có cấu trúc riêng biệt:

```
feature/
├── api/          # API calls & services
│   └── featureApi.ts
├── components/   # React components
│   ├── index.ts
│   └── FeaturePage.tsx
├── data/         # Mock data & constants
│   └── mockData.ts
├── hooks/        # Custom React hooks
│   └── useFeature.ts
└── types/        # TypeScript types
    └── index.ts
```

## Cài đặt & Chạy ứng dụng

### Yêu cầu hệ thống

- Node.js >= 18.x
- npm >= 9.x hoặc yarn >= 1.22.x
- Git

### Cài đặt dependencies

```bash
# Clone repository
git clone <repository-url>
cd steelab/client

# Cài đặt dependencies
npm install
```

### Chạy trên Web (Development)

```bash
# Chạy web dev server
npm run dev:web

# Mở trình duyệt tại http://localhost:3001
```

### Chạy trên Electron (Development)

```bash
# Chạy Electron app
npm run dev

# Ứng dụng sẽ tự động mở cửa sổ Electron
```

### Build Production

```bash
# Build cho web
npm run build

# Build Electron cho Windows
npm run build:win

# Build Electron cho macOS
npm run build:mac

# Build Electron cho Linux
npm run build:linux
```

## Scripts

| Script | Mô tả |
|--------|-------|
| `npm run dev` | Chạy Electron development |
| `npm run dev:web` | Chạy Web development (port 3001) |
| `npm run build` | Build production |
| `npm run build:win` | Build Electron cho Windows (.exe) |
| `npm run build:mac` | Build Electron cho macOS (.dmg) |
| `npm run build:linux` | Build Electron cho Linux (.AppImage) |
| `npm run preview` | Preview production build |
| `npm run lint` | Kiểm tra lỗi ESLint |
| `npm run lint:fix` | Tự động sửa lỗi ESLint |
| `npm run format` | Format code với Prettier |

## Routes

| Route | Trang | Mô tả |
|-------|-------|-------|
| `/` | Chat | Trang chat pháp lý |
| `/draft` | Thư viện | Thư viện mẫu hợp đồng |
| `/editor` | Soạn thảo | Wizard soạn thảo hợp đồng |
| `/preview` | Xem trước | Xem trước & xuất file |
| `/compare` | So sánh | So sánh hợp đồng |
| `/settings` | Cài đặt | Cài đặt ứng dụng |

## Deploy

### Deploy Web (Vercel/Netlify)

1. **Vercel**:
```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

2. **Netlify**:
```bash
# Build
npm run build

# Upload thư mục out/renderer lên Netlify
```

3. **Docker**:
```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/out/renderer /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build và chạy Docker
docker build -t legal-ai .
docker run -p 80:80 legal-ai
```

### Deploy Desktop (Electron)

#### Windows
```bash
# Build
npm run build:win

# Output: dist/LegalAI-Setup-x.x.x.exe
# Có thể publish lên GitHub Releases hoặc website
```

#### macOS
```bash
# Build (yêu cầu macOS)
npm run build:mac

# Output: dist/LegalAI-x.x.x.dmg
# Để publish lên App Store cần Apple Developer Account
```

#### Auto-update
Thêm cấu hình electron-updater trong `electron/main/index.ts`:
```typescript
import { autoUpdater } from 'electron-updater'

app.whenReady().then(() => {
  autoUpdater.checkForUpdatesAndNotify()
})
```

## Xử lý lỗi thường gặp

### 1. Lỗi Module Resolution trong Electron

**Triệu chứng**: `require('electron')` trả về string thay vì module

**Giải pháp**: Sử dụng `npm run dev:web` để phát triển UI, sau đó test trên Electron

### 2. Lỗi Port đã được sử dụng

**Triệu chứng**: `Error: listen EADDRINUSE :::3001`

**Giải pháp**:
```bash
# Tìm và kill process
lsof -i :3001
kill -9 <PID>

# Hoặc đổi port trong vite.config
```

### 3. Lỗi TailwindCSS không apply

**Triệu chứng**: Class Tailwind không có effect

**Giải pháp**:
1. Kiểm tra `tailwind.config.js` có đúng content paths
2. Kiểm tra `@tailwind` directives trong `index.css`
3. Restart dev server

### 4. Lỗi TypeScript type

**Triệu chứng**: Type errors khi build

**Giải pháp**:
```bash
# Kiểm tra types
npx tsc --noEmit

# Xem chi tiết lỗi và sửa theo gợi ý
```

### 5. Lỗi ESLint/Prettier

**Triệu chứng**: Linting errors

**Giải pháp**:
```bash
# Tự động sửa
npm run lint:fix
npm run format
```

### 6. Lỗi Build Electron trên CI/CD

**Triệu chứng**: Build failed trên GitHub Actions

**Giải pháp**:
```yaml
# .github/workflows/build.yml
- name: Install dependencies
  run: npm ci

- name: Build
  run: npm run build:${{ matrix.os }}
  env:
    GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### 7. Dark mode không hoạt động

**Triệu chứng**: Theme không đổi

**Giải pháp**: Kiểm tra class `dark` được apply vào `<html>`:
```typescript
document.documentElement.classList.toggle('dark', isDark)
```

## Debug Tips

### React DevTools
```bash
# Cài đặt React DevTools extension cho trình duyệt
# Hoặc sử dụng standalone:
npx react-devtools
```

### Electron DevTools
```typescript
// Mở DevTools trong Electron
mainWindow.webContents.openDevTools()
```

### Console Logging
```typescript
// Trong renderer process
console.log('Debug:', data)

// Trong main process (Electron)
import { app } from 'electron'
console.log('Main process:', app.getPath('userData'))
```

## Đóng góp

1. Fork repository
2. Tạo branch mới: `git checkout -b feature/ten-tinh-nang`
3. Commit changes: `git commit -m "Add: mô tả thay đổi"`
4. Push branch: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request

### Commit Convention

```
feat: Thêm tính năng mới
fix: Sửa lỗi
docs: Cập nhật tài liệu
style: Format code (không thay đổi logic)
refactor: Tái cấu trúc code
test: Thêm/sửa tests
chore: Cập nhật build tools, dependencies
```

## License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

## Liên hệ

- Email: support@legalai.vn
- Website: https://legalai.vn
- GitHub Issues: [Báo lỗi](https://github.com/your-repo/issues)
