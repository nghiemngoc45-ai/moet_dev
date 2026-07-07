import { AdminPortal, type AdminScreen } from '@/components/admin/AdminPortal';

const allowedScreens: AdminScreen[] = [
  'dashboard',
  'doanhNghiep',
  'miniApp',
  'donViSuDung',
  'apiManagement',
  'apiMonitoring',
  'mauMiniApp',
  'hoTro',
  'baoCao',
  'quanLyHeThong',
];

export default async function AdminScreenPage({ params }: { params: Promise<{ screen: string }> }) {
  const { screen: screenParam } = await params;
  const screen = allowedScreens.includes(screenParam as AdminScreen)
    ? (screenParam as AdminScreen)
    : 'dashboard';

  return <AdminPortal screen={screen} />;
}
