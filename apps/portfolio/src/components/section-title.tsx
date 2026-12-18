import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** Handwritten title shared by every home page section */
export default function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    // font-medium: Caveat is loaded at 500 only; headings default to 600, which would fake a bold
    <h2 className={cn('font-hand text-4xl leading-none font-medium', className)}>
      {children}
    </h2>
  );
}
