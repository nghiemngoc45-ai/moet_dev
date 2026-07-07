import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  FileCode2,
  Globe2,
  KeyRound,
  Layers3,
  LifeBuoy,
  LockKeyhole,
  MonitorCheck,
  Rocket,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const platformFeatures: Feature[] = [
  {
    title: 'Dang ky doanh nghiep',
    description: 'Khoi tao ho so nha phat trien, xac thuc don vi va quan ly thanh vien.',
    icon: Building2,
  },
  {
    title: 'Dang nhap tich hop',
    description: 'SSO, OAuth2 va khoa truy cap duoc gom trong mot luong phe duyet ro rang.',
    icon: KeyRound,
  },
  {
    title: 'Kham pha API',
    description: 'Danh muc API giao duc, du lieu hoc sinh, truong lop va van ban dieu hanh.',
    icon: Compass,
  },
  {
    title: 'Tai lieu ky thuat',
    description: 'Huong dan, mau request, response va quy tac loi cho tung dich vu.',
    icon: FileCode2,
  },
  {
    title: 'Moi truong sandbox',
    description: 'Thu nghiem ung dung voi du lieu mau truoc khi gui phe duyet san xuat.',
    icon: MonitorCheck,
  },
  {
    title: 'Cong cu dong goi',
    description: 'Quan ly phien ban, chung thu so, webhook va cau hinh publish ung dung.',
    icon: TerminalSquare,
  },
];

const metrics = [
  { value: '120+', label: 'API va webhook' },
  { value: '04', label: 'Buoc tich hop chuan' },
  { value: '99.9%', label: 'Muc tieu san sang' },
];

const steps = [
  {
    title: 'Dang ky tai khoan',
    description: 'Tao khong gian lam viec, khai bao thong tin don vi va them nhom ky thuat.',
  },
  {
    title: 'Chon dich vu API',
    description: 'Loc theo nghiep vu giao duc, doc tai lieu va sinh khoa sandbox.',
  },
  {
    title: 'Kiem thu ung dung',
    description: 'Goi API, nhan webhook, theo doi log va chuan hoa bao mat truoc khi gui duyet.',
  },
  {
    title: 'Phat hanh len he thong',
    description: 'Gui ho so phe duyet, gan pham vi truy cap va theo doi trang thai van hanh.',
  },
];

const resources = [
  {
    title: 'Huong dan bat dau',
    description: 'Checklist tich hop tu sandbox den production cho doi ngu ky thuat.',
    icon: BookOpen,
  },
  {
    title: 'Bao mat va tuan thu',
    description: 'OAuth2, IP allowlist, token rotation va chinh sach bao ve du lieu.',
    icon: ShieldCheck,
  },
  {
    title: 'Du lieu giao duc',
    description: 'Schema dung chung cho truong, lop, hoc sinh, giao vien va ho so.',
    icon: Database,
  },
];

const apiCards = [
  'Ho so hoc sinh',
  'Danh muc truong lop',
  'Dich vu thong bao',
  'Thanh toan hoc phi',
  'Van ban dieu hanh',
  'Dong bo danh tinh',
];

const launchChecklist: Feature[] = [
  { title: 'Xac thuc don vi', description: '', icon: LockKeyhole },
  { title: 'Tao ung dung sandbox', description: '', icon: Layers3 },
  { title: 'Kiem tra goi API', description: '', icon: CheckCircle2 },
  { title: 'Mo ticket ho tro', description: '', icon: LifeBuoy },
];

const registerPath = '/dang-ky-doanh-nghiep';
const loginPath = '/dang-nhap';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8F9FF] text-[#080707]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="App Developer Portal">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#032D60] text-white">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-[18px] leading-6 text-[#032D60]">
              App Developer Portal
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Dieu huong chinh">
            {['Nen tang', 'API', 'Quy trinh', 'Ho tro'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="rounded px-4 py-2 text-[16px] leading-6 text-[#032D60] transition hover:bg-[#F3F3F3] hover:text-[#0176D3] focus:outline-none focus:ring-2 focus:ring-[#0176D3]/30"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={loginPath}
              className="hidden rounded px-4 py-2 text-[16px] font-bold leading-6 text-[#032D60] transition hover:bg-[#F3F3F3] hover:text-[#0176D3] focus:outline-none focus:ring-2 focus:ring-[#0176D3]/30 sm:inline-flex"
            >
              Đăng nhập
            </Link>
            <Link
              href={registerPath}
              className="inline-flex min-h-11 items-center gap-2 rounded border-2 border-[#0176D3] bg-[#0176D3] px-5 py-2 text-[16px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/30"
            >
              Đăng ký doanh nghiệp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-[#001639] text-white">
        <div className="absolute inset-0">
          <Image
            src="/developer-portal-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.34]"
          />
          <div className="absolute inset-0 bg-[#001639]/82" />
        </div>

        <div className="relative mx-auto grid min-h-[680px] max-w-[1280px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[14px] leading-5 text-white">
              Nen tang ket noi ung dung giao duc
            </p>
            <h1 className="font-heading text-[40px] font-normal leading-[48px] text-white sm:text-[56px] sm:leading-[64px]">
              App Developer Portal
            </h1>
            <p className="mt-6 text-[18px] leading-8 text-white/86 sm:text-[20px] sm:leading-[30px]">
              Mot cong thong nhat de nha phat trien dang ky ung dung, kham pha API,
              kiem thu sandbox va phat hanh dich vu so len he sinh thai MOET.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={registerPath}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded border-2 border-[#0176D3] bg-[#0176D3] px-8 py-3 text-[16px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/30"
              >
                Đăng ký doanh nghiệp
                <Rocket className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href="#api"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded border-2 border-white bg-white px-8 py-3 text-[16px] leading-6 text-[#080707] shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] transition hover:bg-[#F3F3F3] focus:outline-none focus:ring-4 focus:ring-white/30"
              >
                Xem danh muc API
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white p-4 shadow-[rgba(0,0,0,0.3)_0px_8px_24px]">
            <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F8F9FF]">
              <Image
                src="/developer-portal-hero.png"
                alt="Developer portal dashboard preview"
                width={1000}
                height={640}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="nen-tang" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Nen tang"
          title="Tat ca cong cu tich hop trong mot noi"
          description="Boc tach cac thao tac phuc tap thanh nhung vung lam viec ro rang: dang ky, cap khoa, thu nghiem, tai lieu va giam sat."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Tong quan"
              title="Danh muc dich vu so duoc chuan hoa"
              description="Thiet ke trang theo tinh than Salesforce: ro cau truc, xanh navy tin cay, card trang vien nhe va CTA noi bat."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px]"
              >
                <p className="font-heading text-[40px] leading-[48px] text-[#032D60]">
                  {metric.value}
                </p>
                <p className="mt-2 text-[16px] leading-6 text-[#414752]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="api" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="API"
          title="Kham pha API theo nghiep vu"
          description="Moi API co mo ta pham vi, vi du request, response mau, trang thai san sang va lien ket tai lieu ky thuat."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-2xl border border-[#C0C7D4] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[14px] leading-5 text-[#414752]">Endpoint mau</p>
                <h3 className="font-heading text-[20px] leading-7 text-[#032D60]">
                  Student Profile API
                </h3>
              </div>
              <span className="rounded-full bg-[#EBF7E6] px-3 py-1 text-[14px] leading-5 text-[#166534]">
                San sang
              </span>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-[#001639] p-5 text-[14px] leading-5 text-white">
              <code>{`GET /v1/students/{studentId}
Authorization: Bearer <access_token>

{
  "studentId": "HS-2026-0001",
  "schoolYear": "2026-2027",
  "include": ["class", "guardian"]
}`}</code>
            </pre>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {apiCards.map((name) => (
              <a
                key={name}
                href="#bat-dau"
                className="group flex min-h-[104px] items-center justify-between rounded-2xl border border-[#C0C7D4] bg-white p-5 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] transition hover:-translate-y-1 hover:border-[#0176D3] hover:shadow-[rgba(23,23,23,0.12)_0px_4px_12px_-2px] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/20"
              >
                <span className="text-[16px] font-bold leading-6 text-[#181818]">{name}</span>
                <ArrowRight
                  className="h-5 w-5 text-[#0176D3] transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="quy-trinh" className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Quy trinh"
            title="Tu sandbox den production trong 4 buoc"
            description="Luong lam viec ro rang giup doi ky thuat, don vi quan ly va bo phan phe duyet cung theo doi mot trang thai."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-[#C0C7D4] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px]"
              >
                <p className="font-heading text-[48px] leading-[56px] text-[#C0C7D4]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 font-heading text-[20px] leading-7 text-[#032D60]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[16px] leading-6 text-[#414752]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ho-tro" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tai nguyen"
          title="Ho tro nha phat trien sau khi tich hop"
          description="Tai lieu, dashboard va kenh ho tro duoc thiet ke de rut ngan thoi gian tra cuu trong qua trinh van hanh."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {resources.map((resource) => (
            <FeatureCard key={resource.title} feature={resource} />
          ))}
        </div>
      </section>

      <section id="bat-dau" className="bg-[#001639] py-20 text-white">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="text-[16px] font-bold leading-6 text-[#1B96FF]">San sang ket noi</p>
            <h2 className="mt-3 font-heading text-[32px] font-normal leading-[40px] text-white sm:text-[40px] sm:leading-[48px]">
              Khoi tao workspace va thu nghiem API dau tien
            </h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-8 text-white/82">
              Landing page moi da thay the man hinh template trang, dong thoi tao nen nhan dien
              thong nhat cho toan bo app developer portal.
            </p>
            <Link
              href={registerPath}
              className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded border-2 border-[#0176D3] bg-[#0176D3] px-8 py-3 text-[16px] font-bold leading-6 text-white transition hover:border-[#014486] hover:bg-[#014486] focus:outline-none focus:ring-4 focus:ring-[#0176D3]/30"
            >
              Đăng ký doanh nghiệp
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-6">
            {launchChecklist.map(({ title, icon: Icon }) => (
              <div key={title} className="flex items-center gap-4 border-b border-white/10 py-4 last:border-b-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#032D60]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[16px] font-bold leading-6 text-white">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5E5E5] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-8 text-[14px] leading-5 text-[#414752] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Globe2 className="h-5 w-5 text-[#0176D3]" aria-hidden="true" />
            <span>App Developer Portal - MOET ecosystem</span>
          </div>
          <span>API, sandbox, documentation and support in one workspace.</span>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-xl'}>
      <p className="text-[16px] font-bold leading-6 text-[#0176D3]">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-[32px] font-normal leading-[40px] text-[#032D60] sm:text-[40px] sm:leading-[48px]">
        {title}
      </h2>
      <div className={align === 'center' ? 'mx-auto mt-5 h-1 w-16 rounded-full bg-[#005DA9]' : 'mt-5 h-1 w-16 rounded-full bg-[#005DA9]'} />
      <p className="mt-6 text-[18px] leading-8 text-[#414752]">{description}</p>
    </div>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;

  return (
    <article className="rounded-2xl border border-[#C0C7D4] bg-white p-6 shadow-[rgba(23,23,23,0.08)_0px_2px_8px_-2px,rgba(23,23,23,0.16)_0px_8px_12px_-2px] transition hover:-translate-y-1 hover:shadow-[rgba(23,23,23,0.12)_0px_4px_12px_-2px]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F3FC] text-[#005DA9]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-6 font-heading text-[20px] leading-7 text-[#032D60]">{feature.title}</h3>
      <p className="mt-3 text-[16px] leading-6 text-[#414752]">{feature.description}</p>
    </article>
  );
}
