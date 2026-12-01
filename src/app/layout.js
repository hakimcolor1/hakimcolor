import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

// Title font - modern, premium geometric sans
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['600', '700', '800'],
  display: 'swap',
});
// Body font - clean and highly readable
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const SITE_URL = 'https://hakimcolorportfolio.vercel.app';
const NAME = 'Muhammad Azizul Hakim';
const TITLE = `${NAME} (hakimcolor) | Full Stack MERN & Next.js Developer`;
const DESCRIPTION =
  'Muhammad Azizul Hakim (hakimcolor) — Full Stack Developer from Bangladesh building fast, scalable web apps with React, Next.js, Node.js, MongoDB, PostgreSQL & TypeScript, plus WordPress Elementor & WooCommerce sites. Available for freelance and full-time work.';
const OG_IMAGE = '/hakimcolor%20profile.png';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | hakimcolor`,
  },
  description: DESCRIPTION,
  applicationName: 'hakimcolor Portfolio',
  keywords: [
    'hakimcolor',
    'Muhammad Azizul Hakim',
    'Azizul Hakim',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Next.js Developer',
    'React Developer',
    'Node.js Developer',
    'TypeScript Developer',
    'WordPress Developer',
    'Elementor Developer',
    'WooCommerce Developer',
    'Web Developer Bangladesh',
    'Freelance Web Developer',
    'Portfolio',
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: 'hakimcolor',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
    firstName: 'Muhammad Azizul',
    lastName: 'Hakim',
    username: 'hakimcolor',
    images: [{ url: OG_IMAGE, alt: `${NAME} — Full Stack Developer` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@hakimcolor',
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
};

export const viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: NAME,
      alternateName: 'hakimcolor',
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE}`,
      jobTitle: 'Full Stack Developer',
      description: DESCRIPTION,
      email: 'mailto:hakimcolor777@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jashore',
        addressRegion: 'Khulna',
        addressCountry: 'BD',
      },
      knowsAbout: [
        'React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL',
        'TypeScript', 'JavaScript', 'REST APIs', 'WordPress', 'Elementor', 'WooCommerce',
      ],
      sameAs: [
        'https://github.com/hakimcolor1',
        'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7',
        'https://x.com/hakimcolor',
        'https://www.instagram.com/hakim.color/',
        'https://www.facebook.com/hakimcolorofficial',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'hakimcolor',
      description: DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#person` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${jakarta.variable} ${inter.variable} font-body text-white min-h-screen flex flex-col overflow-x-hidden antialiased selection:bg-green-500 selection:text-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
