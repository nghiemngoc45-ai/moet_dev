/**
 * Root Layout – Next.js App Router
 * Tham khảo react/apps/core
 */
import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'App Developer Portal',
  description: 'Next.js app – template from templates/react',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
