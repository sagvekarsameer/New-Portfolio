import type {Metadata} from 'next';
import {Fraunces, Plus_Jakarta_Sans} from 'next/font/google';
import {FirebaseProvider} from '@/components/FirebaseProvider';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sameer Sagvekar — Handcrafted Software Portfolio',
  description:
    'Software developer in Mumbai. Understanding the world, building clean and thoughtful products through the parts.',
  openGraph: {
    title: 'Sameer Sagvekar — Handcrafted Software Portfolio',
    description:
      'Software developer in Mumbai. Understanding the world, building clean and thoughtful products through the parts.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sameer Sagvekar — Handcrafted Software Portfolio',
    description:
      'Software developer in Mumbai. Understanding the world, building clean and thoughtful products through the parts.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-paper text-ink font-body antialiased" suppressHydrationWarning>
        <FirebaseProvider>{children}</FirebaseProvider>
      </body>
    </html>
  );
}
