'use client';

import {
  GalleryVerticalEnd,
  House,
  type LucideIcon,
  PencilLine,
  Shapes,
  UserRound,
} from 'lucide-react';
import Link from 'next/link';

import { KiranLogoIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { PLAYGROUND_VISIBLE } from '@/lib/playground';
import { cn } from '@/lib/utils';

const siteLinks: Array<{ href: string; label: string; icon: LucideIcon }> = [
  { href: '/', label: 'Home', icon: House },
  { href: '/projects', label: 'Projects', icon: GalleryVerticalEnd },
  { href: '/about', label: 'Profile', icon: UserRound },
  { href: '/articles', label: 'Stories', icon: PencilLine },
  ...(PLAYGROUND_VISIBLE ? [{ href: '/playground', label: 'Playground', icon: Shapes }] : []),
];

type NavLinkProps = {
  link: (typeof siteLinks)[number];
  isActive: boolean;
};

/**
 * Link with an icon that fills in on hover or keyboard focus. On phones the
 * links sit in the floating dock and only the current page shows its name,
 * which slides open as the page changes.
 */
function NavLink({ link, isActive }: NavLinkProps) {
  const Icon = link.icon;

  return (
    <Button
      asChild
      variant="ghost"
      size="sm"
      // 40px tall and pill-shaped, matching the buttons on the right of the bar
      // (44px with a 20px icon below md, for touch). The current page wears the
      // accent's selection colours.
      className={cn(
        'group h-10 rounded-full px-3 max-md:h-11 max-sm:gap-0 sm:px-4',
        isActive &&
          'bg-select-soft text-select-text hover:bg-select-soft hover:text-select-text dark:ring-1 dark:ring-foreground/15',
      )}
    >
      <Link
        href={link.href}
        aria-label={link.label}
        aria-current={isActive ? 'page' : undefined}
      >
        <Icon
          aria-hidden="true"
          className="size-4 transition-[fill] duration-200 group-hover:fill-current max-md:size-5 group-focus-visible:fill-current"
        />
        {/* Animating the column from 0fr to 1fr opens the name smoothly */}
        <span
          className={cn(
            'grid grid-cols-[1fr] transition-[grid-template-columns] duration-300 ease-out motion-reduce:transition-none',
            !isActive && 'max-sm:grid-cols-[0fr]',
          )}
        >
          <span className="min-w-0 overflow-hidden">
            <span className="block whitespace-nowrap max-sm:ps-1.5">
              {link.label}
            </span>
          </span>
        </span>
      </Link>
    </Button>
  );
}

type SiteHeaderProps = {
  /** Current path, used to highlight the active link */
  activePath: string;
  themeToggle: React.ReactNode;
  className?: string;
  /** Width and side padding of the inner row; match it to the page content below */
  widthClassName?: string;
};

/**
 * The header bar shared by the portfolio (desktop) and the showcase, so both
 * always look the same: name and links on the left, theme toggle on the right.
 * On phones the links move into a dock floating above the bottom of the screen.
 */
export function SiteHeader({
  activePath,
  themeToggle,
  className,
  widthClassName = 'max-w-7xl px-4 md:px-8',
}: SiteHeaderProps) {
  return (
    <header
      className={cn(
        'border-border/50 z-50 border-b',
        className,
      )}
    >
      {/* The frosted bar sits on its own layer: blur on the header itself would
          pin the phone dock to the header instead of the screen */}
      <div
        aria-hidden="true"
        className="bg-background/50 absolute inset-0 -z-10 backdrop-blur-md"
      />
      <nav
        aria-label="Main"
        className={cn(
          // Three columns so the links sit in the true centre
          // Three columns so the links sit in the true centre; on phones only
          // the name and toggles stay in the bar
          'mx-auto flex items-center justify-between gap-2 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] md:gap-4',
          widthClassName,
        )}
      >
        <Link
          href="/"
          aria-label="Kiran Pingle, home"
          className="focus-visible:ring-ring/50 flex shrink-0 items-center gap-3 justify-self-start rounded-lg font-medium outline-none focus-visible:ring-[3px]"
        >
          <KiranLogoIcon
            aria-hidden="true"
            className="text-logo size-8 shrink-0"
          />
          <span className="flex flex-col whitespace-nowrap">
            <span className="text-base leading-tight font-semibold">
              Kiran Pingle
            </span>
            <span className="text-muted-foreground text-sm leading-tight">
              Product Design Director
            </span>
          </span>
        </Link>

        <ul
          className={cn(
            'flex items-center gap-1',
            // Phones: a frosted pill floating above the bottom edge
            'max-sm:bg-popover/80 max-sm:ring-foreground/10 max-sm:fixed max-sm:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-sm:left-1/2 max-sm:w-max max-sm:-translate-x-1/2 max-sm:rounded-full max-sm:p-1.5 max-sm:shadow-lg max-sm:ring-1 max-sm:backdrop-blur-xl',
          )}
        >
          {siteLinks.map((link) => {
            const isActive =
              activePath === link.href ||
              activePath.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <NavLink link={link} isActive={isActive} />
              </li>
            );
          })}
        </ul>

        <div className="shrink-0 justify-self-end">{themeToggle}</div>
      </nav>
    </header>
  );
}
