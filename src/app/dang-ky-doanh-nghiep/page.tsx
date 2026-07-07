import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Info,
  Send,
} from 'lucide-react';

const navItems = [
  { label: 'Trang chủ', href: '/' },
  { label: 'API', href: '/#api' },
  { label: 'Tài liệu', href: '/#ho-tro' },
  { label: 'SDK', href: '/#api' },
];

export default function BusinessRegistrationPage() {
  return (
    <main className="min-h-screen bg-[#F3F3F3] text-[#080707]">
      <header className="border-b border-[#001639]/20 bg-[#032D60] text-white shadow-[rgba(23,23,23,0.16)_0px_8px_16px_-4px]">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-3" aria-label="Developer Portal - CSDL Quốc gia Giáo dục">
            <GraduationCap className="h-6 w-6 text-white" aria-hidden="true" />
            <span className="text-[20px] font-bold leading-6 text-white sm:text-[24px]">
              Developer Portal - CSDL Quốc gia Giáo dục
            </span>
          </Link>

          <nav className="hidden items-center gap-3 lg:flex" aria-label="Điều hướng chính">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded px-3 py-2 text-[16px] leading-6 text-white/72 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="/dang-nhap"
              className="rounded px-3 py-2 text-[15px] font-bold leading-6 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              Đăng nhập
            </Link>
            <Link
              href="/dang-ky-doanh-nghiep"
              className="inline-flex min-h-11 items-center rounded-md border-2 border-[#0176D3] bg-[#0176D3] px-6 py-2 text-[15px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#1B96FF]/30"
            >
              Đăng ký doanh nghiệp
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto min-h-[1240px] max-w-[1280px] px-4 pb-24 pt-20 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-[800px]">
          <nav className="mb-8 flex items-center gap-2 text-[15px] leading-6 text-[#414752]" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-[#0176D3]">
              Trang chủ
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-bold text-[#0176D3]">Đăng ký doanh nghiệp</span>
          </nav>

          <form className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] sm:p-10 lg:p-12">
            <div className="max-w-[640px]">
              <h1 className="font-heading text-[32px] font-normal leading-[40px] text-[#032D60] sm:text-[40px] sm:leading-[48px]">
                Đăng ký tài khoản Doanh nghiệp
              </h1>
              <p className="mt-4 text-[18px] leading-8 text-[#414752]">
                Vui lòng cung cấp thông tin doanh nghiệp chính xác để bắt đầu tích hợp vào
                hệ thống Cơ sở dữ liệu Quốc gia ngành Giáo dục.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Field
                id="business-name"
                label="Tên doanh nghiệp"
                placeholder="Ví dụ: Công ty Công nghệ Giáo dục ABC"
                required
              />
              <Field
                id="tax-code"
                label="Mã số thuế"
                placeholder="Nhập 10 hoặc 13 chữ số"
                required
              />
              <Field
                id="representative"
                label="Người đại diện"
                placeholder="Họ và tên người đại diện pháp luật"
                required
              />
              <Field
                id="email"
                label="Business Email"
                placeholder="example@company.com"
                type="email"
                required
              />
            </div>

            <div className="mt-6 space-y-6">
              <Field
                id="phone"
                label="Số điện thoại liên hệ"
                placeholder="Số điện thoại di động hoặc văn phòng"
                required
              />

              <div>
                <label htmlFor="purpose" className="mb-2 block text-[14px] font-bold leading-5 text-[#181818]">
                  Lý do đăng ký & Mục đích sử dụng <span className="text-[#C23934]">*</span>
                </label>
                <textarea
                  id="purpose"
                  name="purpose"
                  rows={5}
                  required
                  placeholder="Mô tả ngắn gọn về giải pháp hoặc dịch vụ doanh nghiệp muốn tích hợp..."
                  className="min-h-[128px] w-full resize-y rounded border border-[#C0C7D4] bg-white px-4 py-3 text-[16px] leading-6 text-[#080707] outline-none transition placeholder:text-[#7F8694] hover:border-[#939393] focus:border-[#0176D3] focus:ring-4 focus:ring-[#0176D3]/10"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-4 rounded-lg bg-[#F3F3F3] p-4 text-[15px] leading-6 text-[#414752]">
              <Info className="mt-0.5 h-5 w-5 flex-none text-[#0176D3]" aria-hidden="true" />
              <p>
                Thông tin đăng ký sẽ được Bộ Giáo dục và Đào tạo thẩm định trong vòng 3-5 ngày làm việc.
                Chúng tôi sẽ gửi thông báo kết quả qua email đã cung cấp.
              </p>
            </div>

            <label className="mt-6 flex items-start gap-3 text-[15px] leading-6 text-[#414752]">
              <input
                type="checkbox"
                required
                className="mt-1 h-5 w-5 rounded border-[#C0C7D4] text-[#0176D3] focus:ring-[#0176D3]/30"
              />
              <span>
                Tôi đồng ý với{' '}
                <Link href="#terms" className="font-medium text-[#0176D3] hover:text-[#014486]">
                  Điều khoản sử dụng
                </Link>{' '}
                và{' '}
                <Link href="#privacy" className="font-medium text-[#0176D3] hover:text-[#014486]">
                  Chính sách bảo mật
                </Link>{' '}
                của CSDL Quốc gia Giáo dục.
              </span>
            </label>

            <button
              type="submit"
              className="mt-8 inline-flex min-h-[52px] min-w-[248px] items-center justify-center gap-3 rounded border-2 border-[#0176D3] bg-[#0176D3] px-8 py-3 text-[16px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/30"
            >
              Gửi yêu cầu đăng ký
              <Send className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-8 text-center text-[16px] leading-6 text-[#414752]">
            Bạn cần hỗ trợ thêm?{' '}
            <Link href="#support" className="font-medium text-[#0176D3] hover:text-[#014486]">
              Liên hệ bộ phận kỹ thuật
            </Link>
          </p>
        </div>
      </section>

      <footer className="border-t border-[#C0C7D4] bg-[#E9EDF5]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_280px_240px] lg:px-12">
          <div>
            <h2 className="text-[24px] font-bold leading-8 text-[#0176D3]">
              CSDL Quốc gia Giáo dục
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#414752]">
              Hệ thống cung cấp API và giải pháp tích hợp dữ liệu chính thống phục vụ phát triển
              ứng dụng trong hệ sinh thái Giáo dục và Đào tạo.
            </p>
            <p className="mt-8 text-[14px] leading-5 text-[#414752]">
              © 2024 Bộ Giáo dục và Đào tạo. Tất cả quyền được bảo lưu.
            </p>
          </div>

          <FooterColumn
            title="TÀI LIỆU"
            links={['Hướng dẫn tích hợp', 'API References', 'Bảng giá Sandbox']}
          />
          <FooterColumn
            title="PHÁP LÝ"
            links={['Chính sách bảo mật', 'Điều khoản sử dụng', 'Liên hệ hỗ trợ']}
          />
        </div>
      </footer>
    </main>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
  required = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[14px] font-bold leading-5 text-[#181818]">
        {label} {required ? <span className="text-[#C23934]">*</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="h-11 w-full rounded border border-[#C0C7D4] bg-white px-4 text-[16px] leading-6 text-[#080707] outline-none transition placeholder:text-[#7F8694] hover:border-[#939393] focus:border-[#0176D3] focus:ring-4 focus:ring-[#0176D3]/10"
      />
    </div>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold leading-5 text-[#181818]">{title}</h3>
      <ul className="mt-5 space-y-4 text-[15px] leading-6 text-[#414752]">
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
