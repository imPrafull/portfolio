import type { MetadataRoute } from 'next';
import { PROFILE } from '@/data/profile';
import { THEME_COLORS } from '@/lib/theme';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PROFILE.name,
    short_name: PROFILE.name,
    start_url: '/',
    display: 'standalone',
    theme_color: THEME_COLORS.light,
    background_color: THEME_COLORS.light,
    icons: [
      { src: '/favicon.ico', sizes: '48x48 32x32 16x16', type: 'image/x-icon' },
      { src: '/logo192.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
