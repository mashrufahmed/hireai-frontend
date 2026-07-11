import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export function Logo({
  className,
  mark = false,
}: {
  className?: string;
  mark?: boolean;
}) {
  return (
    <Link href="/" className={cn('flex items-center gap-2', className)}>
      <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <Sparkles className="size-4" strokeWidth={2.5} />
      </span>
      {!mark && (
        <span className="font-display text-lg font-extrabold tracking-tight">
          Hire<span className="text-primary">AI</span>
        </span>
      )}
    </Link>
  );
}
