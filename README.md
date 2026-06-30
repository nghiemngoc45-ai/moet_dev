# App Developer Portal – React/Next.js Template

Template khởi tạo app React (Next.js App Router + TypeScript + Tailwind), tham khảo **react/apps/core**.

## Cấu trúc

```
app-developer-portal/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx   # Root layout
│   │   └── page.tsx     # Trang chủ
│   ├── components/      # UI components
│   │   └── ui/          # Base components (WelcomeCard mẫu)
│   ├── hooks/           # React hooks (use-example mẫu)
│   ├── lib/             # Utils (cn, helpers)
│   ├── constants/       # Hằng số app
│   ├── types/           # TypeScript types
│   └── styles/
│       └── globals.css  # Tailwind + CSS variables
├── public/
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Yêu cầu

- **Node** >= 18
- **pnpm** (hoặc npm/yarn)

## Cách dùng

1. **Copy template** vào thư mục app mới (vd. `react/apps/my-app`).
2. **Thay placeholder** (nếu có):
   - `app-developer-portal` → tên package (vd. `my-app`)
   - `App Developer Portal` → tên hiển thị (vd. `My App`)
3. **Cài đặt:**

   ```bash
   pnpm install
   ```

4. **Chạy dev:**

   ```bash
   pnpm dev
   ```

5. **Build:**

   ```bash
   pnpm build
   pnpm start
   ```

## Biến môi trường

Copy `.env.example` thành `.env.local` và chỉnh:

- `NEXT_PUBLIC_API_URL` – URL gateway/API
- `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_VERSION`
- `NEXT_PUBLIC_DEBUG_MODE`

## Mở rộng

- Thêm trang: tạo thư mục trong `src/app/` (vd. `src/app/dashboard/page.tsx`).
- Thêm component: `src/components/` (có thể tách `ui/`, `features/`).
- Thêm hook: `src/hooks/`.
- Kết nối API: thêm `src/services/` hoặc `src/api/`, dùng `fetch` hoặc axios.
- Auth / theme / i18n: tham khảo **react/apps/core** (providers, stores).

## Tham chiếu

- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- **react/apps/core** – app mẫu đầy đủ (auth, dashboard, i18n, v.v.)
