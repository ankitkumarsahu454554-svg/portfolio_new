import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ClickEffect } from '@/components/ui/ClickEffect';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { ThemeProvider } from '@/components/layout/ThemeContext';
import { ToastProvider } from '@/components/ui/Toast';
import { Preloader } from '@/components/ui/Preloader';
import { NeuralFlowCanvas } from '@/components/home/NeuralFlowCanvas';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: 'Ankit Kumar Sahu | Computer Science & Engineering (Data Science)',
    template: '%s | Ankit Kumar Sahu',
  },
  description:
    'Portfolio of Ankit Kumar Sahu, Computer Science & Engineering student at NIST University specializing in Data Science, Artificial Intelligence, Machine Learning, and Software Development.',
  keywords: [
    'Ankit Kumar Sahu',
    'Computer Science',
    'Data Science',
    'Artificial Intelligence',
    'Machine Learning',
    'NIST University',
    'Software Development',
    'PyTorch',
    'FastAPI',
    'React',
  ],
  authors: [{ name: 'Ankit Kumar Sahu' }],
  creator: 'Ankit Kumar Sahu',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-new.vercel.app'),
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Ankit Kumar Sahu | Computer Science & Engineering (Data Science)',
    description:
      'Computer Science & Engineering student at NIST University (8.75 CGPA) specializing in Data Science, AI & Machine Learning, and Software Development.',
    url: 'https://portfolio-new.vercel.app',
    siteName: 'Ankit Kumar Sahu Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/profile.jpg',
        width: 1200,
        height: 1600,
        alt: 'Ankit Kumar Sahu — Portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankit Kumar Sahu | Computer Science & Engineering (Data Science)',
    description:
      'Computer Science & Engineering student at NIST University (8.75 CGPA) specializing in Data Science, AI & Machine Learning, and Software Development.',
    images: ['/images/profile.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#FFFFFF] text-[#342923] font-sans antialiased selection:bg-[#F12D36] selection:text-white relative">
        <ThemeProvider>
          <ToastProvider>
            <SmoothScrollProvider>
              {/* Pure White Futuristic Animated Background */}
              <div className="bright-future-backdrop" aria-hidden="true">
                <div className="bright-grid-lines" />
                <div className="bright-light-field bright-field-orange" />
                <div className="bright-light-field bright-field-red" />
                <div className="bright-light-field bright-field-yellow" />
                <NeuralFlowCanvas />
              </div>

              {/* Bright Entrance Curtain */}
              <Preloader />

              {/* Desktop Interactive Cursor */}
              <CustomCursor />

              {/* Global Click / Tap Ripple Effect */}
              <ClickEffect />

              {/* Translucent Warm-White Header & Full-Screen Menu */}
              <FloatingNavbar />

              <div className="relative min-h-screen">{children}</div>

              <Footer />
            </SmoothScrollProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
