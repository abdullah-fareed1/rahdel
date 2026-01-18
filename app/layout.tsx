import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/app/components/navbar';
import Footer from '@/app/components/footer';

export const metadata: Metadata = {
  title: 'Rahdel Digital Solutions | Custom Software Development',
  description: 'We build software that runs your business. From POS systems to e-commerce stores, booking platforms to AI-powered tools — custom digital solutions for businesses ready to grow.',
  keywords: ['software development', 'web development', 'POS systems', 'e-commerce', 'booking systems', 'LMS', 'AI integrations', 'Sri Lanka'],
  authors: [{ name: 'Rahdel Digital Solutions' }],
  openGraph: {
    title: 'Rahdel Digital Solutions | Custom Software Development',
    description: 'We build software that runs your business. Custom digital solutions for businesses ready to grow.',
    url: 'https://rahdel.lk',
    siteName: 'Rahdel Digital Solutions',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahdel Digital Solutions',
    description: 'We build software that runs your business.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}