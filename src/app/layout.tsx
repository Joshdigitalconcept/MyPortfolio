import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Analytics } from '@/components/google-analytics';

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
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%2216 18 22 12 16 6%22></polyline><polyline points=%228 6 2 12 8 18%22></polyline></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
