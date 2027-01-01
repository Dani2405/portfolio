import type { Metadata, Viewport } from 'next';
import Navigation from '@/components/common/Navigation';
import localFont from 'next/font/local';
import Script from 'next/script';
import Footer from '@/components/common/Footer';
import './globals.css';

const raleway = localFont({
  src: '../fonts/raleway-latin.woff2',
  weight: '100 300',
  display: 'swap',
});

const analyticsId = 'G-V7NBZDGBCC';

export const metadata: Metadata = {
  title: 'Daniel Fischer - Full-Stack Engineer',
  description: 'Full-stack developer and cloud engineer in Zurich. Next.js, React, Node.js, Expo and AWS.',
  icons: { icon: '/favicon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141718',
};

export default function RootLayout({children}: { children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={raleway.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        {/* Google Analytics, only on the published site */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} />
            <Script id="analytics">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${analyticsId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
