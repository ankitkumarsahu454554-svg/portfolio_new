import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { ThemeProvider } from '@/components/layout/ThemeContext';
import { ToastProvider } from '@/components/ui/Toast';
import { Preloader } from '@/components/ui/Preloader';
import { NeuralFlowCanvas } from '@/components/home/NeuralFlowCanvas';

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
  themeColor: '#05070A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: 'Ankit Kumar Sahu | Data Science, AI/ML & Software Engineering',
    template: '%s | Ankit Kumar Sahu',
  },
  description:
    'Portfolio of Ankit Kumar Sahu, B-Tech Computer Science & Engineering (Data Science) student at NIST University specializing in Artificial Intelligence, Machine Learning, and Software Development.',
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
    title: 'Ankit Kumar Sahu | Data Science, AI/ML & Software Engineering',
    description:
      'Computer Science & Engineering student at NIST University (8.75 CGPA) specializing in Data Science, AI/ML, and Software Development.',
    url: 'https://portfolio-new.vercel.app',
    siteName: 'Ankit Kumar Sahu Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/profile.png',
        width: 1200,
        height: 1600,
        alt: 'Ankit Kumar Sahu — Portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankit Kumar Sahu | Data Science, AI/ML & Software Engineering',
    description:
      'Computer Science & Engineering student at NIST University (8.75 CGPA) specializing in Data Science, AI/ML, and Software Development.',
    images: ['/images/profile.png'],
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
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#05070A] text-[#F5F7FA] font-sans antialiased selection:bg-[#22D3EE] selection:text-[#05070A] relative">
        <ThemeProvider>
          <ToastProvider>
            <SmoothScrollProvider>
              {/* Signature Neural Constellation Backdrop */}
              <div className="neural-backdrop" aria-hidden="true">
                <div className="neural-perspective-grid" />
                <div className="aurora-blob aurora-cyan" />
                <div className="aurora-blob aurora-lime" />
                <div className="aurora-blob aurora-violet" />
                <NeuralFlowCanvas className="opacity-85" />
              </div>

              {/* 3.5% Subtle Film Grain */}
              <div className="film-grain" aria-hidden="true" />

              {/* Boot Sequence Preloader (<= 1.2s) */}
              <Preloader />

              {/* Desktop Magnetic & Morphing Cursor */}
              <CustomCursor />

              {/* Hide-on-Scroll-Down Floating Pill Nav + Fullscreen Overlay */}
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
