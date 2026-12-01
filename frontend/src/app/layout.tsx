import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { getPortfolioData } from '@/lib/strapi';
import type { CardStyle, ThemePreset } from '@/types';
import './globals.css';

export const dynamic = 'force-dynamic';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Deni Trio Saputra (denisptra) — Software Engineer & UI/UX Designer',
  description:
    'Portfolio and personal notes of Deni Trio Saputra, a Jakarta-based Software Engineer, Frontend Developer, and UI/UX Designer.',
};

const VALID_THEMES: ThemePreset[] = [
  'obsidian-lime',
  'midnight-cyan',
  'carbon-orange',
  'violet-noir',
];
const VALID_CARD_STYLES: CardStyle[] = ['soft-rounded', 'editorial-sharp'];

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { setting } = await getPortfolioData();

  const themePreset: ThemePreset = VALID_THEMES.includes(setting.themePreset)
    ? setting.themePreset
    : 'obsidian-lime';

  const cardStyle: CardStyle = VALID_CARD_STYLES.includes(setting.cardStyle)
    ? setting.cardStyle
    : 'soft-rounded';

  const hex = setting.customAccentHex?.trim() || '';
  const hasValidHex = /^#[0-9A-Fa-f]{6}$/.test(hex);
  const shouldOverrideAccent =
    hasValidHex && (themePreset === 'obsidian-lime' || hex.toUpperCase() !== '#95EC33');

  const htmlStyle = shouldOverrideAccent
    ? ({ '--accent-lime': hex } as React.CSSProperties)
    : undefined;

  return (
    <html
      lang="en"
      data-mode="dark"
      data-theme={themePreset}
      data-card-style={cardStyle}
      style={htmlStyle}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('denisptra-mode');if(m==='light'||m==='dark'){document.documentElement.setAttribute('data-mode',m);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-light)] antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
