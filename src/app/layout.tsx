import type { Metadata, Viewport } from 'next';
import { Montserrat, Great_Vibes, Archivo } from 'next/font/google';
import { SITE } from '@/data/site';
import './globals.css';
import { contactLink } from '@/data/checkout';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

// Archivo porte un axe de largeur : c'est ce qui permet d'obtenir le lettrage
// très large du logo AURA. Remplacer par la police de la marque le jour où le
// fichier est disponible.
const logo = Archivo({
  subsets: ['latin'],
  // Police variable : la graisse et la largeur se règlent en CSS, ce qui permet
  // le lettrage très large du logo sans charger plusieurs fichiers.
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-logo',
  display: 'swap',
});

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s — ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: 'website',
    locale: 'fr_CI',
    siteName: SITE.name,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${script.variable} ${logo.variable}`}>
      <body id="top">
        {children}
        <a href={contactLink} className="whatsapp-contact" aria-label="Contacter AURA BRAND sur WhatsApp" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2a9.83 9.83 0 0 0-8.5 14.76L2 22l5.39-1.41A9.86 9.86 0 1 0 12.04 2zm0 18.04a8.14 8.14 0 0 1-4.16-1.14l-.3-.18-3.2.84.85-3.11-.2-.32a8.13 8.13 0 1 1 7.01 3.91zm4.47-6.11c-.24-.12-1.43-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.25-.63.79-.77.95-.14.17-.28.19-.53.07-.24-.12-1.03-.38-1.96-1.21-.73-.65-1.22-1.45-1.36-1.69-.14-.25-.02-.38.11-.5.11-.11.24-.29.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.79-.2-.47-.39-.41-.54-.42h-.46a.89.89 0 0 0-.65.3c-.22.25-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.43-.59 1.63-1.16.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
