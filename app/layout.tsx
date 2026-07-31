import type { Metadata } from 'next';
import Script from 'next/script';
import { Geist, Geist_Mono } from 'next/font/google';

import { SiteHeader } from '@/components/site/SiteHeader';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Marina Ivanova | Frontend Developer',
    template: '%s | Marina Ivanova',
  },
  description:
    'Portfolio of Marina Ivanova, a frontend developer based in Japan, featuring professional work, personal projects, and illustration.',
  applicationName: 'Marina Ivanova Portfolio',
  openGraph: {
    title: 'Marina Ivanova | Frontend Developer',
    description:
      'Portfolio of Marina Ivanova, a frontend developer based in Japan, featuring professional work, personal projects, and illustration.',
    siteName: 'Marina Ivanova Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Marina Ivanova | Frontend Developer',
    description:
      'Portfolio of Marina Ivanova, a frontend developer based in Japan, featuring professional work, personal projects, and illustration.',
  },
};

const themeInitScript = `
  try {
    const storedTheme = window.localStorage.getItem('portfolio-theme');
    const theme =
      storedTheme === 'light' || storedTheme === 'dark'
        ? storedTheme
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';

    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.style.colorScheme = 'light';
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      data-theme='light'
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} light h-full antialiased`}
    >
      <body className='flex min-h-full flex-col'>
        <Script id='theme-init' strategy='beforeInteractive'>
          {themeInitScript}
        </Script>
        <ThemeProvider>
          <div className='theme-page flex min-h-full flex-col'>
            <div className='mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-16 lg:py-14'>
              <SiteHeader />
            </div>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
