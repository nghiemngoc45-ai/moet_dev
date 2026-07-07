import Link from 'next/link';
import {
  Building2,
  Code2,
  Eye,
  Globe2,
  GraduationCap,
  KeyRound,
  LockKeyhole,
  Mail,
  Network,
  ShieldCheck,
  ShieldUser,
  UserRound,
  Zap,
} from 'lucide-react';

const navItems = [
  { label: 'Trang chủ', href: '/' },
  { label: 'API', href: '/#api' },
  { label: 'Tài liệu', href: '/#ho-tro' },
  { label: 'SDK', href: '/#api' },
  { label: 'Sandbox', href: '/#api' },
];

const demoRoles = [
  {
    title: 'Quản trị viên',
    description: 'Toàn quyền hệ thống & cấu hình',
    icon: ShieldUser,
    tone: 'bg-[#F1F3FC] text-[#032D60]',
    href: '/admin/dashboard',
  },
  {
    title: 'Doanh nghiệp',
    description: 'Quản lý ứng dụng & API Key',
    icon: Building2,
    tone: 'bg-[#F3F3F3] text-[#181818]',
    href: '#doanh-nghiep',
  },
  {
    title: 'Nhân viên',
    description: 'Xem tài liệu & thử nghiệm Sandbox',
    icon: Code2,
    tone: 'bg-[#FEF1EE] text-[#181818]',
    href: '#nhan-vien',
  },
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#EEF3FB] text-[#080707]">
      <header className="border-b border-[#001639]/20 bg-[#032D60] text-white shadow-[rgba(23,23,23,0.16)_0px_8px_16px_-4px]">
        <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-8 lg:px-14">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Developer Portal - CSDL Quốc gia Giáo dục">
            <GraduationCap className="h-6 w-6 flex-none text-white" aria-hidden="true" />
            <span className="max-w-[520px] text-[20px] font-bold leading-7 text-white sm:text-[28px] sm:leading-9">
              Developer Portal - CSDL Quốc gia Giáo dục
            </span>
          </Link>

          <nav className="hidden items-center gap-2 xl:flex" aria-label="Điều hướng chính">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded px-4 py-2 text-[18px] leading-7 text-white/72 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/dang-ky-doanh-nghiep"
              className="hidden min-h-[52px] items-center justify-center rounded-lg border border-[#1B96FF]/45 px-7 py-2 text-center text-[16px] font-bold leading-6 text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-[#1B96FF]/30 md:inline-flex"
            >
              Đăng ký doanh nghiệp
            </Link>
            <Link
              href="/dang-nhap"
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#0176D3] bg-[#0176D3] px-8 py-2 text-[16px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#1B96FF]/30"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid min-h-[900px] max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-24">
        <div className="max-w-[560px] lg:pl-2">
          <h1 className="font-heading text-[44px] font-normal leading-[54px] text-[#032D60] sm:text-[56px] sm:leading-[68px]">
            Nền tảng kết nối dữ liệu giáo dục
          </h1>
          <p className="mt-8 text-[22px] leading-9 text-[#414752]">
            Cung cấp hệ thống API mạnh mẽ, bảo mật để tích hợp các dịch vụ công nghệ giáo dục
            vào cơ sở dữ liệu quốc gia.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4 text-[17px] font-bold leading-7 text-[#4B6FA9]">
              <ShieldCheck className="h-8 w-8 text-[#4B6FA9]" aria-hidden="true" />
              <span>Bảo mật chuẩn quốc tế ISO 27001</span>
            </div>
            <div className="flex items-center gap-4 text-[17px] font-bold leading-7 text-[#4B6FA9]">
              <Zap className="h-8 w-8 text-[#4B6FA9]" aria-hidden="true" />
              <span>Phản hồi API thời gian thực</span>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[620px]">
          <form className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] sm:p-10 lg:p-14">
            <div className="text-center">
              <h2 className="font-heading text-[36px] font-normal leading-[46px] text-[#032D60] sm:text-[42px] sm:leading-[52px]">
                Đăng nhập hệ thống
              </h2>
              <p className="mx-auto mt-4 max-w-[420px] text-[20px] leading-8 text-[#414752]">
                Truy cập vào bảng điều khiển dành cho nhà phát triển
              </p>
            </div>

            <div className="mt-10 space-y-6">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-[16px] font-bold leading-6 text-[#181818]">
                  Email/Tên đăng nhập
                </label>
                <div className="flex h-14 items-center rounded-lg border border-[#C0C7D4] bg-white px-4 transition hover:border-[#939393] focus-within:border-[#0176D3] focus-within:ring-4 focus-within:ring-[#0176D3]/10">
                  <UserRound className="h-6 w-6 flex-none text-[#7F8694]" aria-hidden="true" />
                  <input
                    id="login-email"
                    name="email"
                    type="text"
                    placeholder="vidu@congty.com"
                    className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-[18px] leading-7 text-[#080707] outline-none placeholder:text-[#7F8694]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <label htmlFor="login-password" className="block text-[16px] font-bold leading-6 text-[#181818]">
                    Mật khẩu
                  </label>
                  <Link href="#forgot-password" className="text-[16px] font-bold leading-6 text-[#0176D3] hover:text-[#014486]">
                    Quên mật khẩu?
                  </Link>
                </div>
                <div className="flex h-14 items-center rounded-lg border border-[#C0C7D4] bg-white px-4 transition hover:border-[#939393] focus-within:border-[#0176D3] focus-within:ring-4 focus-within:ring-[#0176D3]/10">
                  <LockKeyhole className="h-6 w-6 flex-none text-[#7F8694]" aria-hidden="true" />
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-[18px] leading-7 text-[#080707] outline-none placeholder:text-[#7F8694]"
                  />
                  <Eye className="h-6 w-6 flex-none text-[#7F8694]" aria-hidden="true" />
                </div>
              </div>

              <label className="flex items-center gap-3 text-[16px] leading-6 text-[#414752]">
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-[#C0C7D4] text-[#0176D3] focus:ring-[#0176D3]/30"
                />
                <span>Duy trì đăng nhập trên thiết bị này</span>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-[60px] w-full items-center justify-center rounded-lg border-2 border-[#0176D3] bg-[#0176D3] px-8 py-3 text-[18px] font-bold leading-7 text-white shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/30"
              >
                Đăng nhập
              </button>
            </div>
          </form>

          <div className="mt-12">
            <div className="flex items-center gap-5">
              <div className="h-px flex-1 bg-[#C0C7D4]" />
              <p className="text-center text-[16px] font-bold uppercase leading-6 text-[#C0C7D4]">
                Truy cập nhanh (Demo roles)
              </p>
              <div className="h-px flex-1 bg-[#C0C7D4]" />
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {demoRoles.map((role) => {
                const Icon = role.icon;

                return (
                  <Link
                    key={role.title}
                    href={role.href}
                    className="min-h-[160px] rounded-xl border border-[#C0C7D4] bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#0176D3] hover:shadow-[rgba(23,23,23,0.12)_0px_4px_12px_-2px] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/20"
                  >
                    <span className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${role.tone}`}>
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="mt-4 block text-[18px] font-bold leading-7 text-[#181818]">
                      {role.title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-5 text-[#7F8694]">
                      {role.description}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C0C7D4] bg-[#E6EBF4]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_280px_280px] lg:px-14">
          <div>
            <h2 className="text-[28px] font-bold leading-9 text-[#0176D3]">
              Developer Portal
            </h2>
            <p className="mt-8 max-w-[520px] text-[16px] leading-8 text-[#414752]">
              Hệ thống cung cấp dịch vụ kết nối dữ liệu chuyên nghiệp dành cho các đối tác
              công nghệ và cơ sở đào tạo trên toàn quốc.
            </p>
            <div className="mt-10 flex items-center gap-5 text-[#7F8694]">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
              <Network className="h-6 w-6" aria-hidden="true" />
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>

          <FooterColumn
            title="HỖ TRỢ"
            links={['Chính sách bảo mật', 'Điều khoản sử dụng', 'Hướng dẫn tích hợp']}
          />
          <FooterColumn
            title="LIÊN KẾT"
            links={['Liên hệ hỗ trợ', 'Cơ sở dữ liệu Quốc gia']}
          />
        </div>

        <div className="border-t border-[#D4DAE5]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-8 text-[15px] leading-6 text-[#414752] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
            <span>© 2024 Bộ Giáo dục và Đào tạo. Tất cả quyền được bảo lưu.</span>
            <span className="flex items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
                Tiếng Việt
              </span>
              <span className="inline-flex items-center gap-2">
                <KeyRound className="h-5 w-5" aria-hidden="true" />
                v2.4.0
              </span>
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-[16px] font-bold leading-6 text-[#181818]">{title}</h3>
      <ul className="mt-7 space-y-5 text-[16px] leading-6 text-[#414752]">
        {links.map((link) => (
          <li key={link}>
            <Link href="#footer" className="hover:text-[#0176D3]">
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
