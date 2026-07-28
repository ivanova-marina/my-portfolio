'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { displayFont, labelFont } from '@/app/fonts';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Art', href: '/art' },
  { label: 'About', href: '/about' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className='theme-border border-b pb-6'>
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_auto] lg:items-end'>
        <div className='order-2 space-y-2 lg:order-1 lg:row-span-2'>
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

        <div
          className={`${labelFont.className} order-1 flex items-center gap-3 text-xs uppercase tracking-[0.14em] lg:order-2 lg:justify-self-end`}
        >
          <ThemeToggle className='px-1 py-2' />
        </div>

        <nav
          aria-label='Primary'
          className={`${labelFont.className} order-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em] lg:order-3 lg:justify-self-end`}
        >
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                className={`theme-nav-link px-4 py-3 ${
                  isActive ? 'theme-nav-link-active' : ''
                }`}
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
