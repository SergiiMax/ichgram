import type { ReactNode } from 'react';
import { cn } from '@/shared/lib';

interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn('w-full bg-white sm:border sm:border-border', className)}>{children}</div>
  );
}
