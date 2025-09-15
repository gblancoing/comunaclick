import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn('font-headline text-2xl font-bold tracking-tight text-primary', className)} {...props}>
      ComunaClick
    </span>
  );
}
