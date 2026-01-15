import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import CustomCursor from '@/components/custom-cursor';
import CustomContextMenu from '@/components/custom-context-menu';
import Script from 'next/script';
import Feedback from '@/components/feedback';
import BirthdayBanner from '@/components/birthday-banner';
import BirthdayParticles from '@/components/birthday-particles';
import { isBirthday } from '@/lib/birthday';

export const metadata: Metadata = {
  title: 'Josh Digital Concept | Digital Product Specialist',
  description: 'Fasinu Joshua is a digital product specialist creating complete solutions, from mobile apps and websites to AI chatbots and branding.',
  openGraph: {
    title: 'Josh Digital Concept | Digital Product Specialist',
    description: 'Fasinu Joshua creates complete digital solutions, from mobile apps and websites to AI chatbots and branding.',
    url: 'https://joshuaf.vercel.app/',
    siteName: 'Josh Digital Concept',
    images: [
      {
        url: 'https://i.ibb.co/Q3M707YK/563592045-1227797376036056-7953628862179679834-n-2.jpg',
        width: 800,
        height: 600,
        alt: 'Fasinu Joshua - Digital Product Specialist',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Josh Digital Concept | Digital Product Specialist',
    description: 'Fasinu Joshua creates complete digital solutions, from mobile apps and websites to AI chatbots and branding.',
    images: ['https://i.ibb.co/Q3M707YK/563592045-1227797376036056-7953628862179679834-n-2.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showBirthdayFeatures = isBirthday();

  return (
    <html lang="en" className="!scroll-smooth custom-cursor">
      <head>
        <meta name="google-site-verification" content="yj_rbqV34jsqiNKqMJsB6R6OubBO6QbNplGZniHw3fE" />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='none'%3E%3Cpath fill='%231E40AF' d='M62.5 70.833l25-20.833-25-20.834-4.167 6.25L75 50l-16.667 14.583 4.167 6.25zM37.5 70.833L12.5 50l25-20.833 4.167 6.25L25 50l16.667 14.583-4.167 6.25z'%3E%3C/path%3E%3C/g%3E%3C/svg%3E" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='none'%3E%3Cpath fill='%231E40AF' d='M62.5 70.833l25-20.833-25-20.834-4.167 6.25L75 50l-16.667 14.583 4.167 6.25zM37.5 70.833L12.5 50l25-20.833 4.167 6.25L25 50l16.667 14.583-4.167 6.25z'%3E%3C/path%3E%3C/g%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-7TQXVP33BM"></Script>
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-7TQXVP33BM');
          `}
        </Script>
      </head>
      <body className="font-body antialiased">
        {showBirthdayFeatures && (
          <>
            <BirthdayBanner />
            <BirthdayParticles />
          </>
        )}
        <CustomCursor />
        <CustomContextMenu />
        {children}
        <Toaster />
        <Feedback />
      </body>
    </html>
  );
}
