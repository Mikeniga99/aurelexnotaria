import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Playfair_Display, DM_Sans, Cinzel } from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-logo',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurelexnotaria.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aurelex Notaire | Office Notarial Paris Ier',
    template: '%s | Aurelex Notaire',
  },
  description:
    'Office notarial Aurelex Notaire à Paris Ier. Actes authentiques en droit immobilier, droit de la famille, successions, droit des affaires et gestion de patrimoine.',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['en_US'],
    siteName: 'Aurelex Notaire',
    title: 'Aurelex Notaire | Office Notarial Paris Ier',
    description:
      'Office notarial à Paris Ier : droit immobilier, droit de la famille, successions, transmission d’entreprise et gestion de patrimoine.',
    images: [{ url: '/images/arriere_grand_ecran.jpg', width: 1200, height: 630, alt: 'Office Notarial Aurelex Notaire' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurelex Notaire | Office Notarial Paris Ier',
    description:
      'Office notarial à Paris Ier : droit immobilier, droit de la famille, successions et droit des affaires.',
    images: ['/images/arriere_grand_ecran.jpg'],
  },
  icons: {
    icon: [
      { url: '/images/favicon.png', type: 'image/png' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const localeHeader = headersList.get('x-next-intl-locale');
  const lang = localeHeader === 'en' ? 'en' : 'fr';

  return (
    <html lang={lang} className={`scroll-smooth ${playfairDisplay.variable} ${dmSans.variable} ${cinzel.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
