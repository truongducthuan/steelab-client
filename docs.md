Prompt/Tài liệu gửi cho AI (Claude)
Role: Bạn là một Senior Software Architect và Lead Developer chuyên về hệ sinh thái JavaScript/TypeScript.

Nhiệm vụ: Khởi tạo và hướng dẫn phát triển dự án phần mềm tên là steelaw.

Mô tả dự án: steelaw là một ứng dụng AI hổ trợ luật cho các công ty ở việt nam sử dụng Desktop đa nền tảng, hiện đại, hiệu năng cao và dễ bảo trì.

1. Tech Stack (Công nghệ lõi)
Core: Electron (phiên bản mới nhất).

Bundler/Build Tool: Vite (để tối ưu tốc độ dev và build).

Frontend Framework: React (Sử dụng Functional Components và Hooks).

Styling: Tailwind CSS (Cấu hình chuẩn, hỗ trợ Dark/Light mode).

State/Server Management: TanStack Query (React Query) v5.

Language: TypeScript (Bắt buộc cho cả Main và Renderer process).

Package Manager: pnpm hoặc yarn.

2. Tiêu chuẩn chất lượng (Code Quality & Formatting)
Cần thiết lập ngay từ đầu các công cụ sau để đảm bảo code sạch ("chuẩn chỉ"):

Linter: ESLint (cấu hình chặt chẽ, sử dụng rule của airbnb hoặc standard-with-typescript, tích hợp plugin cho React Hooks và Query).

Formatter: Prettier (tự động format khi save).

Hooks: Husky & Lint-staged (để chặn commit nếu code chưa đạt chuẩn hoặc chưa format).

Absolute Imports: Cấu hình alias (@/components, @/features,...) để tránh ../../../../.

3. Kiến trúc dự án (Folder Structure)
Yêu cầu cấu trúc thư mục phải rõ ràng (explicit), tách biệt (separation of concerns) và dễ mở rộng (scalable). Sử dụng kiến trúc "Feature-based" thay vì "Type-based" ở renderer để dễ fix bug và scale.

Đề xuất cấu trúc thư mục cụ thể như sau:

Plaintext

root/
├── .husky/                 # Git hooks
├── .vscode/                # VS Code settings (extensions, settings)
├── electron/               # Mã nguồn cho Electron (Main & Preload)
│   ├── main/
│   │   ├── index.ts        # Entry point
│   │   └── ipc/            # Xử lý IPC handlers tách biệt
│   └── preload/
│       └── index.ts        # Context Bridge an toàn
├── src/                    # Mã nguồn React (Renderer)
│   ├── assets/             # Images, fonts, icons
│   ├── components/         # Shared UI components (Button, Input, Modal...) - Dumb components
│   │   └── ui/             # Có thể dùng shadcn/ui hoặc tự build
│   ├── config/             # Biến môi trường, constants
│   ├── features/           # CORE LOGIC - Chia theo tính năng
│   │   ├── auth/           # Ví dụ: Tính năng đăng nhập
│   │   │   ├── components/ # Components riêng của auth
│   │   │   ├── hooks/      # Hooks riêng (useLogin...)
│   │   │   ├── api/        # API calls/Queries liên quan auth
│   │   │   └── types.ts    # Types cục bộ
│   │   └── dashboard/      # Ví dụ: Tính năng Dashboard
│   ├── hooks/              # Global hooks (useTheme, useWindowSize...)
│   ├── layouts/            # Các layout chính (MainLayout, AuthLayout)
│   ├── lib/                # Cấu hình library (axios, react-query client...)
│   ├── routes/             # Cấu hình routing (React Router)
│   ├── services/           # Xử lý logic nghiệp vụ phức tạp hoặc IPC wrappers
│   ├── types/              # Global TypeScript definitions
│   ├── utils/              # Helper functions (date formatting, string manipulation)
│   ├── App.tsx
│   └── main.tsx
├── .eslintrc.js
├── .prettierrc
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
4. Yêu cầu chi tiết khi triển khai
A. React Query Setup
Tách biệt logic gọi API ra khỏi UI components.

Tạo Custom Hooks cho mọi query/mutation (ví dụ: useUser, useUpdateSettings).

Cấu hình QueryClient với staleTime và cacheTime hợp lý để tối ưu hiệu năng.

B. Electron IPC (Inter-Process Communication)
Tuyệt đối không dùng remote module (đã deprecated).

Sử dụng contextBridge và ipcRenderer.invoke / ipcMain.handle cho giao tiếp 2 chiều.

Type-safe IPC: Phải định nghĩa Types cho các kênh IPC để đảm bảo autocomplete và tránh lỗi runtime.

C. Tailwind CSS
Sử dụng @apply hạn chế, ưu tiên utility classes trực tiếp.

Cấu hình theme trong tailwind.config.js để quản lý màu sắc và spacing thống nhất (Design Tokens).

5. Lộ trình thực hiện (Step-by-step Request)
Hãy bắt đầu bằng việc hướng dẫn tôi:

Khởi tạo dự án với Vite + Electron + React + TS.

Cài đặt và cấu hình ESLint, Prettier, Tailwind.

Thiết lập cấu trúc thư mục như yêu cầu trên.

Viết code mẫu cho việc setup React Query và một ví dụ giao tiếp IPC cơ bản giữa Electron và React theo chuẩn an toàn.

Hãy hành động như một Senior Developer, giải thích ngắn gọn tại sao lại làm như vậy ở các bước quan trọng.