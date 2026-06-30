/**
 * Home page – mẫu trang chủ
 */
import { WelcomeCard } from '@/components/ui/WelcomeCard';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <WelcomeCard />
    </main>
  );
}
