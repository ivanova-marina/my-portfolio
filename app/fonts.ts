import { IBM_Plex_Mono, Syne } from 'next/font/google';

export const displayFont = Syne({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
});

export const labelFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
});
