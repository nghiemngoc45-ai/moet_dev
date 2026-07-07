'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Activity,
  AppWindow,
  BarChart3,
  Bell,
  Building2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Database,
  FileText,
  Gauge,
  Headphones,
  LayoutTemplate,
  LogOut,
  MoreHorizontal,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useMemo, useState } from 'react';

export type AdminScreen =
  | 'dashboard'
  | 'doanhNghiep'
  | 'miniApp'
  | 'donViSuDung'
  | 'apiManagement'
  | 'apiMonitoring'
  | 'mauMiniApp'
  | 'hoTro'
  | 'baoCao'
  | 'quanLyHeThong';

type Row = Record<string, string | number>;
type ActionVariant = 'default' | 'business';
type BusinessStatus = 'Chờ duyệt' | 'Hoạt động' | 'Tạm khóa' | 'Ngừng hoạt động' | 'Từ chối';

const menu: Array<{ key: AdminScreen | 'signin'; label: string; icon: LucideIcon; href: string }> = [
  { key: 'dashboard', label: 'Tổng quan', icon: Gauge, href: '/admin/dashboard' },
  { key: 'doanhNghiep', label: 'Doanh nghiệp', icon: Building2, href: '/admin/doanhNghiep' },
  { key: 'miniApp', label: 'Mini App', icon: AppWindow, href: '/admin/miniApp' },
  { key: 'donViSuDung', label: 'Đơn vị sử dụng', icon: Users, href: '/admin/donViSuDung' },
  { key: 'apiManagement', label: 'API', icon: Database, href: '/admin/apiManagement' },
  { key: 'apiMonitoring', label: 'API Monitoring', icon: Activity, href: '/admin/apiMonitoring' },
  { key: 'mauMiniApp', label: 'Mẫu Mini App', icon: LayoutTemplate, href: '/admin/mauMiniApp' },
  { key: 'hoTro', label: 'Hỗ trợ', icon: Headphones, href: '/admin/hoTro' },
  { key: 'baoCao', label: 'Báo cáo', icon: BarChart3, href: '/admin/baoCao' },
  { key: 'quanLyHeThong', label: 'Quản lý hệ thống', icon: Settings, href: '/admin/quanLyHeThong' },
  { key: 'signin', label: 'Đăng xuất', icon: LogOut, href: '/dang-nhap' },
];

const screenTitles: Record<AdminScreen, string> = {
  dashboard: 'Tổng quan',
  doanhNghiep: 'Doanh nghiệp',
  miniApp: 'Mini App',
  donViSuDung: 'Đơn vị sử dụng',
  apiManagement: 'API',
  apiMonitoring: 'API Monitoring',
  mauMiniApp: 'Mẫu Mini App',
  hoTro: 'Hỗ trợ',
  baoCao: 'Báo cáo',
  quanLyHeThong: 'Quản lý hệ thống',
};

const initialBusinesses = [
  { stt: 1, name: 'Công ty Cổ phần Công nghệ XYZ', slug: 'xyz', code: '0101234567', date: '12/05/2023', active: '24/06/2026 08:32', status: 'Hoạt động', meta: '8 Mini App • 15 Developer • 5 Published' },
  { stt: 2, name: 'Tập đoàn Viễn thông ABC', slug: 'abc-telecom', code: '0307855541', date: '15/05/2023', active: '25/06/2026 06:14', status: 'Hoạt động', meta: '24 Mini App • 42 Developer • 18 Published' },
  { stt: 3, name: 'Công ty TNHH Phần mềm 123', slug: 'phan-mem-123', code: '0407122234', date: '18/05/2023', active: '20/06/2026 14:05', status: 'Chờ duyệt', meta: '2 Mini App • 6 Developer • 0 Published' },
  { stt: 4, name: 'Hợp tác xã Công nghệ Mới', slug: 'cong-nghe-moi', code: '0505566778', date: '20/05/2023', active: '10/05/2026 09:47', status: 'Tạm khóa', meta: '1 Mini App • 3 Developer • 1 Published' },
  { stt: 5, name: 'Công ty TNHH Giáo dục Thông minh', slug: 'giao-duc-thong-minh', code: '0612345678', date: '22/05/2023', active: '25/06/2026 07:58', status: 'Hoạt động', meta: '12 Mini App • 28 Developer • 9 Published' },
  { stt: 6, name: 'Startup AI Việt Nam', slug: 'startup-ai-viet-nam', code: '0798765432', date: '25/05/2023', active: '18/06/2026 11:30', status: 'Chờ duyệt', meta: '5 Mini App • 10 Developer • 3 Published' },
  { stt: 7, name: 'Công ty Cổ phần EduCloud Việt Nam', slug: 'educloud-viet-nam', code: '0319988776', date: '28/05/2023', active: '26/06/2026 15:22', status: 'Hoạt động', meta: '16 Mini App • 34 Developer • 12 Published' },
  { stt: 8, name: 'Nền tảng Học liệu Mở', slug: 'hoc-lieu-mo', code: '0202345678', date: '30/05/2023', active: '16/06/2026 10:11', status: 'Ngừng hoạt động', meta: '3 Mini App • 5 Developer • 1 Published' },
  { stt: 9, name: 'VN School Services', slug: 'vn-school-services', code: '0109988123', date: '03/06/2023', active: '27/06/2026 13:41', status: 'Hoạt động', meta: '10 Mini App • 17 Developer • 7 Published' },
  { stt: 10, name: 'Công ty Cổ phần Số hóa Trường học', slug: 'so-hoa-truong-hoc', code: '0108899001', date: '08/06/2023', active: '21/06/2026 16:09', status: 'Tạm khóa', meta: '6 Mini App • 11 Developer • 4 Published' },
];

const miniApps = [
  { stt: 1, name: 'Sổ liên lạc số', category: 'Giáo dục', version: '2.4.1', owner: 'Công ty Cổ phần EduCloud Việt Nam', ownerSlug: 'educloud-viet-nam', users: '128 đơn vị', status: 'Đã xuất bản' },
  { stt: 2, name: 'Thanh toán học phí', category: 'Tài chính', version: '1.8.0', owner: 'Công ty Cổ phần Công nghệ XYZ', ownerSlug: 'xyz', users: '34 đơn vị', status: 'Chờ duyệt' },
  { stt: 3, name: 'Thư viện học liệu', category: 'Học liệu', version: '0.9.5', owner: 'Nền tảng Học liệu Mở', ownerSlug: 'hoc-lieu-mo', users: '18 đơn vị', status: 'Bản nháp' },
  { stt: 4, name: 'Quản lý xe đưa đón', category: 'Tiện ích', version: '1.0.2', owner: 'VN School Services', ownerSlug: 'vn-school-services', users: '47 đơn vị', status: 'Từ chối' },
  { stt: 5, name: 'Đăng ký tuyển sinh trực tuyến', category: 'Tuyển sinh', version: '3.1.0', owner: 'Tập đoàn Viễn thông ABC', ownerSlug: 'abc-telecom', users: '210 đơn vị', status: 'Đã xuất bản' },
  { stt: 6, name: 'Hồ sơ học sinh điện tử', category: 'Dữ liệu', version: '2.0.3', owner: 'Công ty TNHH Giáo dục Thông minh', ownerSlug: 'giao-duc-thong-minh', users: '156 đơn vị', status: 'Đã xuất bản' },
  { stt: 7, name: 'Trợ lý AI học tập', category: 'AI', version: '0.7.2', owner: 'Startup AI Việt Nam', ownerSlug: 'startup-ai-viet-nam', users: '12 đơn vị', status: 'Chờ duyệt' },
  { stt: 8, name: 'Cổng khảo sát phụ huynh', category: 'Khảo sát', version: '1.3.4', owner: 'Công ty Cổ phần Số hóa Trường học', ownerSlug: 'so-hoa-truong-hoc', users: '64 đơn vị', status: 'Đã xuất bản' },
  { stt: 9, name: 'Lịch công tác nhà trường', category: 'Vận hành', version: '1.6.8', owner: 'Hợp tác xã Công nghệ Mới', ownerSlug: 'cong-nghe-moi', users: '29 đơn vị', status: 'Đã xuất bản' },
  { stt: 10, name: 'Kho học liệu STEM', category: 'Học liệu', version: '1.1.0', owner: 'Công ty TNHH Phần mềm 123', ownerSlug: 'phan-mem-123', users: '8 đơn vị', status: 'Bản nháp' },
];

const usageUnits = [
  { stt: 1, name: 'Trường THPT Chu Văn An', type: 'Trường THPT', province: 'Hà Nội', apps: 8, calls: '1.2M', status: 'Hoạt động' },
  { stt: 2, name: 'Sở GD&ĐT Đà Nẵng', type: 'Sở GD&ĐT', province: 'Đà Nẵng', apps: 16, calls: '3.5M', status: 'Hoạt động' },
  { stt: 3, name: 'Phòng GD&ĐT Quận 1', type: 'Phòng GD&ĐT', province: 'TP.HCM', apps: 5, calls: '420K', status: 'Tạm khóa' },
  { stt: 4, name: 'Trường Tiểu học Nguyễn Du', type: 'Trường Tiểu học', province: 'Nghệ An', apps: 3, calls: '88K', status: 'Ngừng hoạt động' },
  { stt: 5, name: 'Trường THCS Trưng Vương', type: 'Trường THCS', province: 'Hà Nội', apps: 7, calls: '640K', status: 'Hoạt động' },
  { stt: 6, name: 'Sở GD&ĐT Cần Thơ', type: 'Sở GD&ĐT', province: 'Cần Thơ', apps: 14, calls: '2.1M', status: 'Hoạt động' },
  { stt: 7, name: 'Trường THPT Lê Quý Đôn', type: 'Trường THPT', province: 'Khánh Hòa', apps: 6, calls: '532K', status: 'Hoạt động' },
  { stt: 8, name: 'Phòng GD&ĐT Thành phố Huế', type: 'Phòng GD&ĐT', province: 'Thừa Thiên Huế', apps: 9, calls: '780K', status: 'Hoạt động' },
  { stt: 9, name: 'Trường Tiểu học Võ Thị Sáu', type: 'Trường Tiểu học', province: 'Bình Dương', apps: 4, calls: '210K', status: 'Tạm khóa' },
  { stt: 10, name: 'Trường THCS Nguyễn Trãi', type: 'Trường THCS', province: 'Hải Phòng', apps: 5, calls: '356K', status: 'Hoạt động' },
];

const apis = [
  { stt: 1, name: 'Student Profile API', method: 'GET', endpoint: '/v1/students/{id}', version: 'v2.1', status: 'Published' },
  { stt: 2, name: 'School Catalog API', method: 'GET', endpoint: '/v1/schools', version: 'v1.4', status: 'Published' },
  { stt: 3, name: 'Tuition Payment API', method: 'POST', endpoint: '/v1/payments/tuition', version: 'v0.8', status: 'Draft' },
  { stt: 4, name: 'Document Dispatch API', method: 'PATCH', endpoint: '/v1/documents/{id}', version: 'v1.0', status: 'Draft' },
  { stt: 5, name: 'Teacher Directory API', method: 'GET', endpoint: '/v1/teachers', version: 'v1.2', status: 'Published' },
  { stt: 6, name: 'Attendance Sync API', method: 'POST', endpoint: '/v1/attendance/sync', version: 'v1.1', status: 'Published' },
  { stt: 7, name: 'Learning Resource API', method: 'GET', endpoint: '/v1/resources', version: 'v2.0', status: 'Published' },
  { stt: 8, name: 'Admission Application API', method: 'POST', endpoint: '/v1/admissions/applications', version: 'v0.9', status: 'Draft' },
  { stt: 9, name: 'Organization Lookup API', method: 'GET', endpoint: '/v1/organizations/{code}', version: 'v1.5', status: 'Published' },
  { stt: 10, name: 'Notification Webhook API', method: 'POST', endpoint: '/v1/webhooks/notifications', version: 'v1.0', status: 'Published' },
];

const apiLogs = [
  { time: '10:42:18', app: 'Sổ liên lạc số', method: 'GET', endpoint: '/v1/students', code: '200', latency: '148ms' },
  { time: '10:41:53', app: 'Thanh toán học phí', method: 'POST', endpoint: '/v1/payments', code: '422', latency: '212ms' },
  { time: '10:40:07', app: 'Thư viện học liệu', method: 'GET', endpoint: '/v1/resources', code: '500', latency: '864ms' },
  { time: '10:38:44', app: 'Hồ sơ học sinh điện tử', method: 'GET', endpoint: '/v1/students/HS-2026-0201', code: '200', latency: '131ms' },
  { time: '10:36:12', app: 'Đăng ký tuyển sinh trực tuyến', method: 'POST', endpoint: '/v1/admissions/applications', code: '200', latency: '205ms' },
  { time: '10:34:50', app: 'Trợ lý AI học tập', method: 'GET', endpoint: '/v1/resources/recommendations', code: '200', latency: '252ms' },
  { time: '10:31:29', app: 'Cổng khảo sát phụ huynh', method: 'POST', endpoint: '/v1/surveys/responses', code: '200', latency: '184ms' },
  { time: '10:29:14', app: 'Lịch công tác nhà trường', method: 'GET', endpoint: '/v1/calendar/events', code: '200', latency: '96ms' },
  { time: '10:25:40', app: 'Kho học liệu STEM', method: 'GET', endpoint: '/v1/resources/stem', code: '422', latency: '328ms' },
  { time: '10:22:03', app: 'Quản lý xe đưa đón', method: 'PATCH', endpoint: '/v1/transport/routes/{id}', code: '200', latency: '175ms' },
];

const templates = [
  { stt: 1, name: 'Dashboard trường học', type: 'Dashboard', screens: 6, created: 18, status: 'Published' },
  { stt: 2, name: 'Biểu mẫu thu thập hồ sơ', type: 'Form', screens: 4, created: 11, status: 'Draft' },
  { stt: 3, name: 'Danh sách học liệu', type: 'List', screens: 5, created: 9, status: 'Published' },
  { stt: 4, name: 'Quy trình phê duyệt tuyển sinh', type: 'Workflow', screens: 7, created: 14, status: 'Published' },
  { stt: 5, name: 'Trang thanh toán học phí', type: 'Payment', screens: 5, created: 22, status: 'Published' },
  { stt: 6, name: 'Mẫu khảo sát phụ huynh', type: 'Survey', screens: 3, created: 8, status: 'Draft' },
  { stt: 7, name: 'Kho tài liệu môn học', type: 'Content', screens: 6, created: 16, status: 'Published' },
  { stt: 8, name: 'Bảng điều khiển API Key', type: 'Dashboard', screens: 4, created: 7, status: 'Draft' },
  { stt: 9, name: 'Ứng dụng điểm danh', type: 'Utility', screens: 5, created: 13, status: 'Published' },
  { stt: 10, name: 'Theo dõi xe đưa đón', type: 'Map', screens: 6, created: 10, status: 'Draft' },
];

const tickets = [
  { stt: 1, title: 'Không nhận được webhook thanh toán', business: 'Công ty Cổ phần EduCloud Việt Nam', sender: 'Nguyễn Minh', priority: 'Cao', status: 'Chờ xử lý', date: '07/07/2026' },
  { stt: 2, title: 'Yêu cầu tăng rate limit', business: 'Công ty Cổ phần Công nghệ XYZ', sender: 'Trần Hà', priority: 'Trung bình', status: 'Đang xử lý', date: '06/07/2026' },
  { stt: 3, title: 'Cập nhật tài liệu API học sinh', business: 'Nền tảng Học liệu Mở', sender: 'Lê An', priority: 'Thấp', status: 'Đã hoàn thành', date: '05/07/2026' },
  { stt: 4, title: 'Xác minh domain callback', business: 'Tập đoàn Viễn thông ABC', sender: 'Phạm Hoàng', priority: 'Trung bình', status: 'Chờ xử lý', date: '05/07/2026' },
  { stt: 5, title: 'Không tạo được API Key sandbox', business: 'Startup AI Việt Nam', sender: 'Vũ Linh', priority: 'Cao', status: 'Đang xử lý', date: '04/07/2026' },
  { stt: 6, title: 'Cần cấp quyền publish Mini App', business: 'Công ty TNHH Giáo dục Thông minh', sender: 'Đỗ Trang', priority: 'Trung bình', status: 'Chờ xử lý', date: '04/07/2026' },
  { stt: 7, title: 'Sai callback trạng thái tuyển sinh', business: 'Công ty TNHH Phần mềm 123', sender: 'Bùi Long', priority: 'Cao', status: 'Đang xử lý', date: '03/07/2026' },
  { stt: 8, title: 'Đổi email quản trị doanh nghiệp', business: 'VN School Services', sender: 'Ngô Mai', priority: 'Thấp', status: 'Đã hoàn thành', date: '03/07/2026' },
  { stt: 9, title: 'Lỗi timeout khi đồng bộ điểm danh', business: 'Công ty Cổ phần Số hóa Trường học', sender: 'Hoàng Nam', priority: 'Trung bình', status: 'Đang xử lý', date: '02/07/2026' },
  { stt: 10, title: 'Yêu cầu mở khóa tài khoản developer', business: 'Hợp tác xã Công nghệ Mới', sender: 'Phan Quân', priority: 'Cao', status: 'Chờ xử lý', date: '01/07/2026' },
];

const reports = [
  { stt: 1, name: 'Tổng hợp Mini App tháng 07', range: '01/07 - 07/07', format: 'Excel', created: '07/07/2026' },
  { stt: 2, name: 'Thống kê API Gateway', range: '30 ngày qua', format: 'PDF', created: '06/07/2026' },
  { stt: 3, name: 'Doanh nghiệp chờ duyệt', range: 'Quý III/2026', format: 'Excel', created: '05/07/2026' },
  { stt: 4, name: 'Hiệu năng Mini App', range: '7 ngày qua', format: 'PDF', created: '04/07/2026' },
  { stt: 5, name: 'Đơn vị sử dụng theo tỉnh', range: 'Tháng 06/2026', format: 'Excel', created: '03/07/2026' },
  { stt: 6, name: 'Ticket hỗ trợ quá hạn', range: '30 ngày qua', format: 'Excel', created: '02/07/2026' },
  { stt: 7, name: 'API lỗi cao nhất', range: '24 giờ qua', format: 'PDF', created: '01/07/2026' },
  { stt: 8, name: 'Developer hoạt động', range: 'Tháng 06/2026', format: 'Excel', created: '30/06/2026' },
  { stt: 9, name: 'Mini App theo danh mục', range: 'Quý II/2026', format: 'PDF', created: '29/06/2026' },
  { stt: 10, name: 'Tổng hợp kiểm duyệt', range: 'Quý II/2026', format: 'Excel', created: '28/06/2026' },
];

export function AdminPortal({ screen }: { screen: AdminScreen }) {
  const [businessRows, setBusinessRows] = useState(initialBusinesses);
  const [businessActionNotice, setBusinessActionNotice] = useState<string | null>(null);

  const handleBusinessStatusChange = (slug: string, status: BusinessStatus) => {
    const targetBusiness = businessRows.find((business) => business.slug === slug);

    setBusinessRows((currentRows) =>
      currentRows.map((business) =>
        business.slug === slug
          ? {
              ...business,
              status,
              active: new Date().toLocaleString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : business,
      ),
    );

    if (status === 'Từ chối' && targetBusiness) {
      setBusinessActionNotice(
        `Đã chuyển ${targetBusiness.name} sang trạng thái Từ chối. Email từ chối đã được gửi; doanh nghiệp cần đăng ký lại từ đầu.`,
      );
      return;
    }

    setBusinessActionNotice(null);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#0F172A]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[312px] border-r border-[#D8DDE6] bg-white lg:block">
        <Link href="/admin/dashboard" className="flex h-[76px] items-center gap-3 border-b border-[#D8DDE6] px-6">
          <span className="grid h-7 w-7 grid-cols-2 gap-1">
            <span className="bg-[#0176D3]" />
            <span className="bg-[#BDE3FF]" />
            <span className="bg-[#BDE3FF]" />
            <span className="bg-[#0176D3]" />
          </span>
          <span>
            <span className="block text-[18px] font-bold leading-6 text-[#0F172A]">Quản trị viên</span>
            <span className="block text-[14px] leading-5 text-[#64748B]">Enterprise Portal</span>
          </span>
        </Link>
        <nav className="space-y-1 px-3 py-5" aria-label="Admin sidebar">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = item.key === screen;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`flex min-h-12 items-center gap-3 rounded-lg px-4 text-[16px] leading-6 transition ${
                  active ? 'bg-[#0B5CAB] font-bold text-white' : 'text-[#24324B] hover:bg-[#F3F7FC] hover:text-[#0B5CAB]'
                }`}
              >
                <Icon className="h-5 w-5 flex-none" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-[312px]">
        <header className="sticky top-0 z-30 border-b border-[#D8DDE6] bg-white">
          <div className="flex h-[76px] items-center justify-between gap-5 px-4 sm:px-10">
            <div className="flex items-center gap-3 text-[16px] leading-6">
              <Link href="/admin/dashboard" className="text-[#64748B] hover:text-[#0B5CAB]">Trang chủ</Link>
              <span className="text-[#64748B]">›</span>
              <h1 className="text-[22px] font-bold leading-8 text-[#0F172A]">{screenTitles[screen]}</h1>
            </div>
            <div className="flex items-center gap-5 text-[#4A5568]">
              <button type="button" className="relative" aria-label="Thông báo">
                <Bell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#EA001E]" />
              </button>
              <button type="button" aria-label="Trợ giúp"><CircleHelp className="h-5 w-5" /></button>
              <span className="h-10 w-10 rounded-full bg-[linear-gradient(135deg,#CBD5E1,#64748B)] ring-2 ring-[#D8DDE6]" />
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-10">
          {screen === 'dashboard' ? <Dashboard /> : null}
          {screen === 'doanhNghiep' ? (
            <BusinessManagement
              businesses={businessRows}
              notice={businessActionNotice}
              onBusinessStatusChange={handleBusinessStatusChange}
            />
          ) : null}
          {screen === 'miniApp' ? <MiniAppManagement businesses={businessRows} /> : null}
          {screen === 'donViSuDung' ? <UsageUnitManagement /> : null}
          {screen === 'apiManagement' ? <ApiManagement /> : null}
          {screen === 'apiMonitoring' ? <ApiMonitoring /> : null}
          {screen === 'mauMiniApp' ? <TemplateManagement /> : null}
          {screen === 'hoTro' ? <SupportManagement /> : null}
          {screen === 'baoCao' ? <Reports /> : null}
          {screen === 'quanLyHeThong' ? <SystemManagement /> : null}
        </main>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-7">
      <PageHeader title="Tổng quan" description="Theo dõi sức khỏe hệ sinh thái, hồ sơ chờ duyệt, Mini App và API đang hoạt động." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Doanh nghiệp" value="10" tone="text-[#0F172A]" />
        <Kpi label="Mini App" value="10" tone="text-[#0B5CAB]" />
        <Kpi label="Đơn vị sử dụng" value="10" tone="text-[#16A34A]" />
        <Kpi label="API đang quản lý" value="10" tone="text-[#D97706]" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Top 10 Mini App">
          <DataTable rows={miniApps} columns={['stt', 'name', 'owner', 'users', 'status']} />
        </Card>
        <Card title="Hoạt động gần đây">
          <DataTable rows={apiLogs} columns={['time', 'app', 'code', 'latency']} />
        </Card>
      </div>
    </div>
  );
}

function BusinessManagement({
  businesses,
  notice,
  onBusinessStatusChange,
}: {
  businesses: typeof initialBusinesses;
  notice: string | null;
  onBusinessStatusChange: (slug: string, status: BusinessStatus) => void;
}) {
  const searchParams = useSearchParams();
  const businessSlug = searchParams.get('business');
  const businessName = businesses.find((item) => item.slug === businessSlug)?.name;
  const rows = businessSlug ? businesses.filter((item) => item.slug === businessSlug) : businesses;

  return (
    <ListScreen
      title={businessName ? `Doanh nghiệp: ${businessName}` : 'Doanh nghiệp'}
      description="Quản lý các đơn vị phát triển và phát hành Mini App trên nền tảng"
      kpis={[
        ['Tổng doanh nghiệp', String(rows.length), 'text-[#0F172A]'],
        ['Chờ duyệt', String(rows.filter((item) => item.status === 'Chờ duyệt').length), 'text-[#D97706]'],
        ['Hoạt động', String(rows.filter((item) => item.status === 'Hoạt động').length), 'text-[#16A34A]'],
        ['Tạm khóa', String(rows.filter((item) => item.status === 'Tạm khóa').length), 'text-[#2563EB]'],
        ['Ngừng hoạt động', String(rows.filter((item) => item.status === 'Ngừng hoạt động').length), 'text-[#2563EB]'],
        ['Từ chối', String(rows.filter((item) => item.status === 'Từ chối').length), 'text-[#EA001E]'],
      ]}
      placeholder="Tìm kiếm theo tên doanh nghiệp, MST, email liên hệ"
      tabs={['Tất cả', 'Chờ duyệt', 'Hoạt động', 'Tạm khóa', 'Ngừng hoạt động', 'Từ chối']}
      rows={rows}
      columns={['stt', 'name', 'date', 'active', 'status']}
      actionVariant="business"
      notice={notice}
      onBusinessStatusChange={onBusinessStatusChange}
      secondaryAction={businessName ? 'Xóa bộ lọc doanh nghiệp' : undefined}
      secondaryHref="/admin/doanhNghiep"
    />
  );
}

function MiniAppManagement({ businesses }: { businesses: typeof initialBusinesses }) {
  const searchParams = useSearchParams();
  const businessSlug = searchParams.get('business');
  const businessName = businesses.find((item) => item.slug === businessSlug)?.name;
  const rows = businessSlug ? miniApps.filter((item) => item.ownerSlug === businessSlug) : miniApps;

  return (
    <ListScreen
      title={businessName ? `Mini App của ${businessName}` : 'Mini App'}
      description="Kiểm duyệt, phát hành, theo dõi phiên bản và trạng thái Mini App."
      kpis={[
        ['Tổng Mini App', String(rows.length), 'text-[#0F172A]'],
        ['Published', String(rows.filter((item) => item.status.includes('xuất bản')).length), 'text-[#16A34A]'],
        ['Chờ duyệt', String(rows.filter((item) => item.status === 'Chờ duyệt').length), 'text-[#D97706]'],
        ['Draft', String(rows.filter((item) => item.status === 'Bản nháp').length), 'text-[#2563EB]'],
        ['Từ chối', String(rows.filter((item) => item.status === 'Từ chối').length), 'text-[#EA001E]'],
      ]}
      placeholder="Tìm theo tên Mini App hoặc doanh nghiệp"
      tabs={['Tất cả', 'Đã xuất bản', 'Chờ duyệt', 'Bản nháp', 'Từ chối']}
      rows={rows}
      columns={['stt', 'name', 'category', 'version', 'owner', 'status']}
      primaryAction="+ Mini App"
      secondaryAction={businessName ? 'Xóa bộ lọc doanh nghiệp' : undefined}
      secondaryHref="/admin/miniApp"
    />
  );
}

function UsageUnitManagement() {
  return (
    <ListScreen
      title="Đơn vị sử dụng"
      description="Theo dõi trường, sở, phòng đang cài đặt và gọi API qua Mini App."
      kpis={[
        ['Tổng đơn vị', '10', 'text-[#0F172A]'],
        ['Hoạt động', '7', 'text-[#16A34A]'],
        ['Tạm khóa', '2', 'text-[#2563EB]'],
        ['Ngừng hoạt động', '1', 'text-[#EA001E]'],
      ]}
      placeholder="Tìm theo tên đơn vị"
      tabs={['Tất cả', 'Hoạt động', 'Tạm khóa', 'Ngừng hoạt động']}
      rows={usageUnits}
      columns={['stt', 'name', 'type', 'province', 'apps', 'calls', 'status']}
      primaryAction="Xuất danh sách"
    />
  );
}

function ApiManagement() {
  return (
    <ListScreen
      title="API"
      description="Quản lý endpoint, method, version, trạng thái và tài liệu OpenAPI."
      kpis={[
        ['Tổng API', '10', 'text-[#0F172A]'],
        ['Published', '7', 'text-[#16A34A]'],
        ['Draft', '3', 'text-[#2563EB]'],
      ]}
      placeholder="Tìm theo tên API hoặc endpoint"
      tabs={['Tất cả', 'Published', 'Draft']}
      rows={apis}
      columns={['stt', 'name', 'method', 'endpoint', 'version', 'status']}
      primaryAction="+ API"
      secondaryAction="Import OpenAPI/Swagger"
    />
  );
}

function ApiMonitoring() {
  return (
    <div className="space-y-7">
      <PageHeader title="API Monitoring" description="Giám sát request, lỗi, latency, Mini App và doanh nghiệp gọi API." />
      <FilterStrip filters={['7 ngày qua', 'Tất cả API', 'Tất cả doanh nghiệp', 'Tất cả Mini App', 'Tất cả status']} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Tổng requests" value="18.4M" tone="text-[#0F172A]" />
        <Kpi label="Tỷ lệ lỗi" value="0.42%" tone="text-[#EA001E]" />
        <Kpi label="Latency TB" value="184ms" tone="text-[#D97706]" />
        <Kpi label="API đang dùng" value="96" tone="text-[#16A34A]" />
        <Kpi label="Mini App gọi API" value="302" tone="text-[#0B5CAB]" />
      </div>
      <Card title="Log request gần đây">
        <DataTable rows={apiLogs} columns={['time', 'app', 'method', 'endpoint', 'code', 'latency']} />
      </Card>
    </div>
  );
}

function TemplateManagement() {
  return (
    <ListScreen
      title="Mẫu Mini App"
      description="Quản lý các mẫu Mini App được tạo bằng trình tạo Mini App."
      kpis={[
        ['Tổng mẫu', '10', 'text-[#0F172A]'],
        ['Published', '6', 'text-[#16A34A]'],
        ['Draft', '4', 'text-[#2563EB]'],
      ]}
      placeholder="Tìm theo tên hoặc mô tả template"
      tabs={['Tất cả', 'Published', 'Draft']}
      rows={templates}
      columns={['stt', 'name', 'type', 'screens', 'created', 'status']}
      primaryAction="+ Tạo mẫu"
    />
  );
}

function SupportManagement() {
  return (
    <ListScreen
      title="Hỗ trợ"
      description="Theo dõi ticket hỗ trợ từ doanh nghiệp và người dùng."
      kpis={[
        ['Tất cả', '10', 'text-[#0F172A]'],
        ['Chờ xử lý', '4', 'text-[#D97706]'],
        ['Đang xử lý', '4', 'text-[#2563EB]'],
        ['Đã hoàn thành', '2', 'text-[#16A34A]'],
      ]}
      placeholder="Tìm theo tiêu đề, người gửi, doanh nghiệp"
      tabs={['Tất cả', 'Chờ xử lý', 'Đang xử lý', 'Đã hoàn thành']}
      rows={tickets}
      columns={['stt', 'title', 'business', 'sender', 'priority', 'status', 'date']}
      primaryAction="Nhận xử lý"
    />
  );
}

function Reports() {
  return (
    <div className="space-y-7">
      <PageHeader title="Báo cáo" description="Tạo và tải báo cáo Mini App, API, doanh nghiệp và đơn vị sử dụng." />
      <Card title="Tạo báo cáo">
        <div className="grid gap-4 md:grid-cols-4">
          {['Tổng hợp Mini App', '30 ngày qua', 'Tất cả doanh nghiệp', 'Excel'].map((value) => (
            <select key={value} className="h-11 rounded-lg border border-[#C9D1DE] bg-white px-3 text-[15px] leading-6">
              <option>{value}</option>
            </select>
          ))}
        </div>
        <button type="button" className="mt-5 rounded-lg border border-[#0B5CAB] bg-[#0B5CAB] px-7 py-3 text-[15px] font-bold leading-6 text-white">Tạo báo cáo</button>
      </Card>
      <Card title="Danh sách báo cáo">
        <DataTable rows={reports} columns={['stt', 'name', 'range', 'format', 'created']} />
      </Card>
    </div>
  );
}

function SystemManagement() {
  const settings = [
    { label: 'Tên hệ thống', value: 'Developer Portal - CSDL Quốc gia Giáo dục' },
    { label: 'Phiên bản', value: 'v2.4.0' },
    { label: 'Môi trường', value: 'Production' },
    { label: 'API Gateway', value: 'Online' },
    { label: 'Database', value: 'Healthy' },
    { label: 'Email hỗ trợ', value: 'support@moet.gov.vn' },
    { label: 'OAuth2 Provider', value: 'MOET Identity' },
    { label: 'Token rotation', value: '90 ngày' },
    { label: 'Backup gần nhất', value: '07/07/2026 02:00' },
    { label: 'Trạng thái vận hành', value: 'Ổn định' },
  ];

  return (
    <div className="space-y-7">
      <PageHeader title="Quản lý hệ thống" description="Cấu hình hệ thống, bảo mật, thông báo, nhật ký và sao lưu." />
      <Card title="Thông tin hệ thống">
        <DataTable rows={settings} columns={['label', 'value']} />
      </Card>
    </div>
  );
}

function ListScreen({
  title,
  description,
  kpis,
  placeholder,
  tabs,
  rows,
  columns,
  primaryAction,
  secondaryAction,
  secondaryHref,
  actionVariant = 'default',
  notice,
  onBusinessStatusChange,
}: {
  title: string;
  description: string;
  kpis: Array<[string, string, string]>;
  placeholder: string;
  tabs: string[];
  rows: Row[];
  columns: string[];
  primaryAction?: string;
  secondaryAction?: string;
  secondaryHref?: string;
  actionVariant?: ActionVariant;
  notice?: string | null;
  onBusinessStatusChange?: (slug: string, status: BusinessStatus) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesQuery = !normalized || Object.values(row).join(' ').toLowerCase().includes(normalized);
      const rowStatus = String(row.status ?? '');
      const matchesTab = activeTab === 'Tất cả' || rowStatus.includes(activeTab);
      return matchesQuery && matchesTab;
    });
  }, [activeTab, query, rows]);

  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description}>
        <div className="flex flex-wrap gap-3">
          {secondaryAction ? <ActionLink href={secondaryHref ?? '#'} tone="neutral">{secondaryAction}</ActionLink> : null}
          {primaryAction ? <button type="button" className="rounded-lg border border-[#0B5CAB] bg-[#0B5CAB] px-6 py-3 text-[15px] font-bold leading-6 text-white">{primaryAction}</button> : null}
        </div>
      </PageHeader>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {kpis.map(([label, value, tone]) => <Kpi key={label} label={label} value={value} tone={tone} />)}
      </div>

      {notice ? (
        <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-[14px] leading-6 text-[#991B1B]">
          {notice}
        </div>
      ) : null}

      <div className="relative max-w-[462px]">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#94A3B8]" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className="h-10 w-full rounded border border-[#C9D1DE] bg-white pl-10 pr-4 text-[14px] leading-5 outline-none focus:border-[#0B5CAB] focus:ring-4 focus:ring-[#0176D3]/10"
        />
      </div>

      <Card noPadding>
        <div className="flex gap-2 overflow-x-auto border-b border-[#D8DDE6] px-5 pt-3">
          {tabs.map((tab) => {
            const count = rows.filter((row) => tab === 'Tất cả' || String(row.status ?? '').includes(tab)).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-10 whitespace-nowrap border-b-2 px-4 text-[14px] leading-5 ${
                  activeTab === tab ? 'border-[#0B5CAB] font-medium text-[#0B5CAB]' : 'border-transparent text-[#0F172A] hover:text-[#0B5CAB]'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>
        <DataTable rows={filtered} columns={columns} actionVariant={actionVariant} onBusinessStatusChange={onBusinessStatusChange} />
        <Pagination total={filtered.length} noun={title.toLowerCase()} />
      </Card>
    </div>
  );
}

function PageHeader({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <h2 className="text-[28px] font-bold leading-9 text-[#0F172A]">{title}</h2>
        <p className="mt-1 text-[14px] leading-6 text-[#8B95A9]">{description}</p>
      </div>
      {children}
    </div>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <article className="rounded-lg border border-[#C9D1DE] bg-white p-6">
      <p className="text-[14px] leading-5 text-[#52627A]">{label}</p>
      <p className={`mt-2 text-[30px] font-bold leading-9 ${tone}`}>{value}</p>
    </article>
  );
}

function Card({ title, children, noPadding = false }: { title?: string; children: React.ReactNode; noPadding?: boolean }) {
  return (
    <section className={`rounded-lg border border-[#C9D1DE] bg-white ${noPadding ? '' : 'p-6'}`}>
      {title ? <h3 className="mb-5 text-[18px] font-bold leading-7 text-[#0F172A]">{title}</h3> : null}
      {children}
    </section>
  );
}

function FilterStrip({ filters }: { filters: string[] }) {
  return (
    <div className="flex flex-wrap gap-3 rounded-lg border border-[#C9D1DE] bg-white p-4">
      {filters.map((filter) => (
        <select key={filter} className="h-10 rounded border border-[#C9D1DE] bg-white px-3 text-[14px] leading-5 text-[#52627A]">
          <option>{filter}</option>
        </select>
      ))}
    </div>
  );
}

function DataTable({
  rows,
  columns,
  actionVariant = 'default',
  onBusinessStatusChange,
}: {
  rows: Row[];
  columns: string[];
  actionVariant?: ActionVariant;
  onBusinessStatusChange?: (slug: string, status: BusinessStatus) => void;
}) {
  if (!rows.length) {
    return <div className="py-12 text-center text-[15px] leading-6 text-[#52627A]">Không có dữ liệu</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left">
        <thead className="border-b border-[#D8DDE6] bg-[#F7F7F7]">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-5 py-4 text-[13px] font-bold uppercase leading-5 text-[#24324B]">{columnLabels[column] ?? column}</th>
            ))}
            <th className="px-5 py-4 text-right text-[13px] font-bold uppercase leading-5 text-[#24324B]">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EEF1F5] bg-white">
          {rows.map((row, index) => (
            <tr key={`${row.name ?? row.title ?? row.label}-${index}`} className="hover:bg-[#F8FAFC]">
              {columns.map((column) => (
                <td key={column} className="max-w-[360px] px-5 py-4 align-middle text-[14px] leading-6 text-[#344256]">
                  {renderCell(row, column, actionVariant)}
                </td>
              ))}
              <td className="px-5 py-4 text-right">
                {actionVariant === 'business' ? <BusinessActions row={row} onBusinessStatusChange={onBusinessStatusChange} /> : <DefaultActions row={row} />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderCell(row: Row, column: string, actionVariant: ActionVariant) {
  if (column === 'status' || column === 'priority' || column === 'method' || column === 'code') {
    return <Badge value={String(row[column] ?? '')} />;
  }

  if (column === 'name' && actionVariant === 'business') {
    return (
      <div>
        <p className="font-bold text-[#0F172A]">{row.name}</p>
        <p className="text-[13px] leading-5 text-[#8B95A9]">MST: {row.code}</p>
        <p className="text-[13px] leading-5 text-[#8B95A9]">{row.meta}</p>
      </div>
    );
  }

  return <span className="line-clamp-2">{row[column]}</span>;
}

function BusinessActions({
  row,
  onBusinessStatusChange,
}: {
  row: Row;
  onBusinessStatusChange?: (slug: string, status: BusinessStatus) => void;
}) {
  const status = String(row.status);
  const href = `/admin/miniApp?business=${row.slug}`;
  const slug = String(row.slug ?? '');
  const changeStatus = (nextStatus: BusinessStatus) => {
    if (slug) {
      onBusinessStatusChange?.(slug, nextStatus);
    }
  };

  return (
    <div className="flex flex-wrap justify-end gap-2">
      <ActionLink href={href} tone="neutral">Xem</ActionLink>
      {status === 'Chờ duyệt' ? (
        <>
          <ActionButton tone="success" onClick={() => changeStatus('Hoạt động')}>Duyệt</ActionButton>
          <ActionButton tone="danger" onClick={() => changeStatus('Từ chối')}>Từ chối</ActionButton>
        </>
      ) : null}
      {status === 'Hoạt động' ? (
        <>
          <ActionButton tone="warning" onClick={() => changeStatus('Tạm khóa')}>Tạm khóa</ActionButton>
          <ActionButton tone="neutral" onClick={() => changeStatus('Ngừng hoạt động')}>Ngừng</ActionButton>
        </>
      ) : null}
      {status === 'Tạm khóa' ? (
        <>
          <ActionButton tone="blue" onClick={() => changeStatus('Hoạt động')}>Mở khóa</ActionButton>
          <ActionButton tone="neutral" onClick={() => changeStatus('Ngừng hoạt động')}>Ngừng</ActionButton>
        </>
      ) : null}
    </div>
  );
}

function DefaultActions({ row }: { row: Row }) {
  const href = row.ownerSlug ? `/admin/doanhNghiep?business=${row.ownerSlug}` : '#';
  return (
    <div className="flex justify-end gap-2">
      {row.ownerSlug ? <ActionLink href={href} tone="neutral">Doanh nghiệp</ActionLink> : null}
      <button type="button" className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#C9D1DE] bg-white text-[#24324B] hover:bg-[#F3F7FC]" aria-label="Mở thao tác">
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function ActionLink({ href, tone, children }: { href: string; tone: ActionTone; children: React.ReactNode }) {
  return (
    <Link href={href} className={actionClassName(tone)}>
      {children}
    </Link>
  );
}

type ActionTone = 'neutral' | 'success' | 'danger' | 'warning' | 'blue';

function ActionButton({ tone, children, onClick }: { tone: ActionTone; children: React.ReactNode; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={actionClassName(tone)}>{children}</button>;
}

function actionClassName(tone: ActionTone) {
  const base = 'inline-flex h-8 items-center justify-center rounded-lg border px-3 text-[13px] leading-5 transition';
  const tones: Record<ActionTone, string> = {
    neutral: 'border-[#C9D1DE] bg-white text-[#0F172A] hover:bg-[#F8FAFC]',
    success: 'border-[#16A34A] bg-white text-[#16A34A] hover:bg-[#ECFDF3]',
    danger: 'border-[#EA001E] bg-white text-[#EA001E] hover:bg-[#FFF1F1]',
    warning: 'border-[#F59E0B] bg-[#FFF7ED] text-[#D97706] hover:bg-[#FFEDD5]',
    blue: 'border-[#0B5CAB] bg-[#EFF6FF] text-[#0B5CAB] hover:bg-[#DBEAFE]',
  };
  return `${base} ${tones[tone]}`;
}

function Badge({ value }: { value: string }) {
  const lower = value.toLowerCase();
  const tone = lower.includes('hoạt động') || lower.includes('published') || lower.includes('xuất bản') || lower.includes('200') || lower.includes('hoàn thành')
    ? 'bg-[#DCFCE7] text-[#16A34A]'
    : lower.includes('chờ') || lower.includes('draft') || lower.includes('nháp') || lower.includes('422') || lower.includes('trung bình')
      ? 'bg-[#FEF3C7] text-[#D97706]'
      : lower.includes('tạm khóa') || lower.includes('mở khóa')
        ? 'bg-[#DBEAFE] text-[#2563EB]'
        : lower.includes('từ chối') || lower.includes('500') || lower.includes('cao') || lower.includes('ngừng')
          ? 'bg-[#FFE4E6] text-[#EA001E]'
          : 'bg-[#F1F5F9] text-[#344256]';

  return <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium leading-5 ${tone}`}>{value}</span>;
}

function Pagination({ total, noun }: { total: number; noun: string }) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#D8DDE6] px-5 py-4 text-[14px] leading-5 text-[#8B95A9] sm:flex-row sm:items-center sm:justify-between">
      <span>Hiển thị 1-{total} / {total} {noun}</span>
      <div className="flex items-center gap-2">
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8DDE6] bg-white text-[#CBD5E1]"><ChevronLeft className="h-4 w-4" /></button>
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B5CAB] bg-[#0B5CAB] text-white">1</button>
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8DDE6] bg-white text-[#24324B]"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

const columnLabels: Record<string, string> = {
  stt: 'STT',
  name: 'Doanh nghiệp',
  date: 'Ngày đăng ký',
  active: 'Lần cuối hoạt động',
  status: 'Trạng thái',
  category: 'Danh mục',
  version: 'Version',
  owner: 'Doanh nghiệp',
  users: 'Đơn vị sử dụng',
  type: 'Loại',
  province: 'Tỉnh/Thành',
  apps: 'Mini App',
  calls: 'API Calls',
  method: 'Method',
  endpoint: 'Endpoint',
  screens: 'Màn hình',
  created: 'Đã tạo',
  title: 'Tiêu đề',
  business: 'Doanh nghiệp',
  sender: 'Người gửi',
  priority: 'Mức độ',
  range: 'Thời gian',
  format: 'Định dạng',
  time: 'Thời gian',
  app: 'Mini App',
  code: 'HTTP',
  latency: 'Response time',
  label: 'Cấu hình',
  value: 'Giá trị',
};
