import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import profileImg from '@/assets/profile-pic.jpg';
import { PROFILE } from '@/data/profile';
import { SITE_URL } from '@/lib/site';
import { THEME_COLORS, THEME_SCRIPT } from '@/lib/theme';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  // The default fallback is based on Arial, which would also draw the "→" missing from this font.
  adjustFontFallback: false,
});

const TITLE = `${PROFILE.name} | ${PROFILE.title}`;
const DESCRIPTION = 'Prafull Sakpal, Senior Frontend Engineer in Mumbai. Angular, Ionic and React.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: PROFILE.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: profileImg.src,
        width: profileImg.width,
        height: profileImg.height,
        alt: `Portrait of ${PROFILE.name}`,
      },
    ],
  },
  twitter: { card: 'summary' },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLORS.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // THEME_SCRIPT sets data-theme before hydration, hence suppressHydrationWarning.
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
