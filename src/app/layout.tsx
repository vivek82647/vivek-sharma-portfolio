import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vivek Sharma | AI & Machine Learning Engineer · Python Developer',
  description: 'Portfolio of Vivek G. Sharma — AI and Machine Learning Engineer, Python Developer, and builder of intelligent software products.',
  metadataBase: new URL('https://viveksharmaportfolio-sigma.vercel.app'),
  openGraph: {
    title: 'Vivek Sharma | AI & Machine Learning Engineer · Python Developer',
    description: 'AI & Machine Learning Engineer and Python Developer building practical AI applications and intelligent software products.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
