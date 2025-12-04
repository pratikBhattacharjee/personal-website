import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Pratik Bhattacharjee - Computer Scientist & Founder',
    template: '%s | Pratik Bhattacharjee'
  },
  description: 'Computer scientist, founder, and builder working at the intersection of AI, technology, and entrepreneurship.',
  keywords: ['Pratik Bhattacharjee', 'Computer Science', 'AI', 'Startups', 'Technology'],
  authors: [{ name: 'Pratik Bhattacharjee' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Pratik Bhattacharjee',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <div className="fixed inset-0 -z-10 bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
        </div>
        <Navbar />
        <div className="flex-1 mx-auto max-w-4xl w-full px-6 py-12">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
