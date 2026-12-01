import { Space_Grotesk, Syne } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

// Title font - bold geometric display face (agency style)
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['600', '700', '800'],
});
// Body font - modern grotesk, clean and readable
const grotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Muhamaad Azizul Hakim | Full Stack Developer',
  description:
    'Full Stack Developer specializing in MERN Stack, TypeScript, PostgreSQL, and WordPress. Available for freelance and full-time opportunities.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${grotesk.variable} font-body text-white min-h-screen flex flex-col overflow-x-hidden antialiased selection:bg-green-500 selection:text-black`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
