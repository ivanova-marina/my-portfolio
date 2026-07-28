import Link from 'next/link';

import { displayFont, labelFont } from '@/app/fonts';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Art', href: '/art' },
  { label: 'About', href: '/about' },
];

export function SiteHeader() {
  return (
    <header className='theme-border border-b pb-6'>
      <div className='flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between'>
        <div className='space-y-2'>
          <p
            className={`${labelFont.className} theme-label text-[0.68rem] uppercase tracking-[0.34em]`}
          >
            Portfolio
          </p>
          <Link href='/' className='inline-block'>
            <p
              className={`${displayFont.className} text-2xl font-bold tracking-[-0.02em] sm:text-3xl`}
            >
              Marina Ivanova
            </p>
          </Link>
        </div>

        <nav
          aria-label='Primary'
          className={`${labelFont.className} flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em]`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              className='theme-nav-link px-4 py-3'
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle className='theme-nav-link px-4 py-3' />
        </nav>
      </div>
    </header>
  );
}
