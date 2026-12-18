'use client';

import { usePathname } from 'next/navigation';

import { SiteHeader } from '@/components/layout/site-header';
import { ThemeToggle } from '@/components/theme-toggle';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <SiteHeader
      activePath={pathname}
      // Sun/moon switches light and dark
      themeToggle={<ThemeToggle />}
      className="fixed top-0 right-0 left-0"
      // Same width and side padding as the page content, so the logo lines up with titles
      widthClassName="bigger-container"
    />
  );
};

export default Navbar;
