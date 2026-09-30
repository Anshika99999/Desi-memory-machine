import type { Metadata } from 'next';
import { Rozha_One, Yatra_One, Bebas_Neue, Kalam, Special_Elite } from 'next/font/google';
import './globals.css';

const rozhaOne = Rozha_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-rozha',
  display: 'swap',
});

const yatraOne = Yatra_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-yatra',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const kalam = Kalam({
  weight: ['300', '400', '700'],
  subsets: ['latin', 'devanagari'],
  variable: '--font-kalam',
  display: 'swap',
});

const specialElite = Special_Elite({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-typewriter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://desimemorymachine.com'),
  title: 'DESI MEMORY MACHINE™ — A Machine For Remembering Things',
  description:
    'An interactive desi art object and memory archive. Vintage suitcase, childhood scrapbook, railway tickets, cassettes, cutting chai, and Indian pop-art nostalgia.',
  keywords: [
    'Desi Memory Machine',
    'Indian Nostalgia',
    'Vintage India',
    'Interactive Scrapbook',
    'Bollywood 90s',
    'Truck Art',
    'Desi Art Object',
  ],
  openGraph: {
    title: 'DESI MEMORY MACHINE™',
    description: 'A machine for remembering things. Interactive desi art object and memory archive.',
    images: ['/assets/desi_memory_machine_title.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rozhaOne.variable} ${yatraOne.variable} ${bebasNeue.variable} ${kalam.variable} ${specialElite.variable} h-full select-none`}
    >
      <body className="min-h-full bg-[#eeece5] text-[#171512] antialiased overflow-x-hidden relative selection:bg-[#f29b24] selection:text-[#171512]">
        {children}
      </body>
    </html>
  );
}
