import type { ReactNode } from 'react'

import { cn } from '@/components/project-demos/finance-dashboard/lib/utils'

type TileProps = {
  children: ReactNode
  className?: string
  tone?: 'dark' | 'violet' | 'rose'
  as?: 'div' | 'button'
  onClick?: () => void
}

const toneClasses: Record<NonNullable<TileProps['tone']>, string> = {
  dark: 'bg-(--glass) backdrop-blur-2xl backdrop-saturate-150',
  // Deep brand shades so white text reads at 4.5:1 or more, in light and dark
  violet: 'bg-gradient-to-br from-(--primary-deep) to-(--primary-deeper) text-primary-foreground',
  rose: 'bg-gradient-to-br from-(--destructive-deep) to-(--destructive-deeper) text-destructive-foreground',
}

export function Tile({ children, className, tone = 'dark', as = 'div', onClick }: TileProps) {
  const Comp = as as 'div'
  return (
    <Comp
      onClick={onClick}
      className={cn(
        'relative flex flex-col rounded-[1.75rem] p-5 text-left shadow-(--glass-shadow) transition-transform duration-200',
        toneClasses[tone],
        onClick && 'cursor-pointer hover:-translate-y-0.5',
        className,
      )}
    >
      {children}
    </Comp>
  )
}
