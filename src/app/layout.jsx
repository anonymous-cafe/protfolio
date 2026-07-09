import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { site } from '@/data/site';

export const metadata = {
  metadataBase: new URL('https://rayhanbiswas.vercel.app'),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`
  },
  description: 'Professional portfolio of RAYHAN BISWAS, Performance Marketing Specialist focused on Google Ads, Meta Ads, analytics, tracking, landing pages, and conversion systems.',
  keywords: ['Rayhan Biswas', 'Performance Marketing Specialist', 'Google Ads Expert', 'Meta Ads Expert', 'GA4', 'GTM', 'Meta Pixel', 'Conversion API'],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
    url: 'https://rayhanbiswas.vercel.app',
    siteName: site.name,
    images: [{ url: '/images/og-image.svg', width: 1200, height: 630, alt: site.name }],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
    images: ['/images/og-image.svg']
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.svg'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
