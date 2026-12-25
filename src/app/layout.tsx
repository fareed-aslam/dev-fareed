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

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Muhammad Fareed',
  alternateName: ['Fareed Mughal', 'Fareed Aslam', 'fareed-aslam'],
  url: 'https://dev-fareed.vercel.app',
  image: 'https://dev-fareed.vercel.app/images/fareed-avatar-round.png',
  jobTitle: 'Full-Stack, .NET & Applied AI/ML Engineer',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'FAST-NUCES (National University of Computer and Emerging Sciences)',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Karachi',
    addressCountry: 'PK',
  },
  knowsAbout: [
    'Full-Stack Development',
    'Next.js',
    'TypeScript',
    'C#',
    'ASP.NET Core Web API',
    'Cloud Computing',
    'DevOps',
    'Artificial Intelligence',
    'Machine Learning',
    'Computer Vision',
  ],
  sameAs: [
    'https://github.com/fareed-aslam',
    'https://www.linkedin.com/in/fareed-mughal',
    'https://scholar.google.com/citations?user=OUjjNxkAAAAJ',
    'https://orcid.org/0009-0008-1678-0634',
    'https://www.researchgate.net/profile/Muhammad-Fareed-36',
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://dev-fareed.vercel.app'),
  title: 'Muhammad Fareed (Fareed Mughal) — Full-Stack, .NET & Applied AI Engineer',
  description:
    'Portfolio of Muhammad Fareed (Fareed Mughal · @fareed-aslam), CS @ FAST-NUCES Karachi. Full-Stack (Next.js, C#, ASP.NET Core Web API), Cloud/DevOps, and Applied AI/ML projects including GazeWarp, ISHARA, Dawai, and Dziner.ai.',
  keywords: [
    'Muhammad Fareed',
    'Fareed Mughal',
    'Fareed Aslam',
    'fareed-aslam',
    'Full Stack Developer Karachi',
    'ASP.NET Core Web API',
    'Next.js Developer',
    'Applied AI Engineer',
    'FAST-NUCES',
    'GazeWarp',
  ],
  alternates: {
    canonical: 'https://dev-fareed.vercel.app',
  },
  verification: {
    google: 'f--ofMObW7WMAKIReVvglm57Ny2GYBh0lue08Xm1ozU',
  },
  openGraph: {
    title: 'Muhammad Fareed (Fareed Mughal) — Full-Stack, .NET & Applied AI Engineer',
    description:
      'Selected AI, Computer Vision, Full-Stack (.NET & Next.js), and Cloud engineering projects by Muhammad Fareed.',
    url: 'https://dev-fareed.vercel.app',
    siteName: 'Muhammad Fareed Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Fareed (Fareed Mughal) — Full-Stack & Applied AI Engineer',
    description:
      'Selected AI, Computer Vision, Full-Stack (.NET & Next.js), and Cloud engineering projects by Muhammad Fareed.',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
