import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AIR PHARMACEUTICALS | Respiring a Healthier Tomorrow',
  description:
    'AIR PHARMACEUTICALS is an Indian pharmaceutical marketing company headquartered in Vaishali, Ghaziabad, specialising in respiratory medicine, inhalation therapy, allergy management, anti-infective treatments, and nutritional healthcare.',
  openGraph: {
    title: 'AIR PHARMACEUTICALS | Respiring a Healthier Tomorrow',
    description:
      'Breathing Life. Building Health. Specialised respiratory healthcare and quality-conscious pharmaceutical formulations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/assets/aistudio/image_2a97cf98.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-white text-slate-900 antialiased selection:bg-sky-100 selection:text-sky-900">
        {children}
      </body>
    </html>
  );
}
