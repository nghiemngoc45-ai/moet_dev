'use client';

import { cn } from '@/lib/utils';

interface WelcomeCardProps {
  className?: string;
}

export function WelcomeCard({ className }: WelcomeCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card p-8 shadow-sm',
        className
      )}
    >
      <h1 className="text-2xl font-semibold text-foreground">
        App Developer Portal
      </h1>
      <p className="mt-2 text-muted-foreground">
        Next.js + TypeScript + Tailwind. Thay nội dung và thêm trang trong{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 text-sm">src/app</code>
        .
      </p>
    </div>
  );
}
