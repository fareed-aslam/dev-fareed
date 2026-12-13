import type { Metadata } from 'next';
import { JetBrains_Mono, Poppins } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muhammad Fareed — Full Stack Developer Portfolio',
  description:
    'Thoughtful interfaces and solid full-stack engineering by Muhammad Fareed. Selected AI products, web platforms, experience, and technical writing.',
  openGraph: {
    title: 'Muhammad Fareed — Full Stack Developer Portfolio',
    description:
      'Thoughtful interfaces and solid full-stack engineering by Muhammad Fareed. Selected AI products, web platforms, experience, and technical writing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Fareed — Full Stack Developer Portfolio',
    description:
      'Thoughtful interfaces and solid full-stack engineering by Muhammad Fareed. Selected AI products, web platforms, experience, and technical writing.',
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/images/fareed-avatar-round.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/images/fareed-avatar-round.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark scroll-smooth ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-black text-white antialiased selection:bg-[#FD321C] selection:text-black overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
