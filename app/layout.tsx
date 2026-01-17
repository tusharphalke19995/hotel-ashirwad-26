import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ashirwad Hotel | Ghodegaon Pune – Near Manchar & Bhimashankar',
  description: 'Experience luxury and comfort at Ashirwad Hotel in Ghodegaon, Pune. Perfect location near Manchar & Bhimashankar. Book your stay today.',
  keywords: ['hotel', 'lodging', 'Ghodegaon', 'Pune', 'Bhimashankar', 'Manchar', 'luxury hotel', 'hotel booking', 'accommodation', 'Maharashtra'],
  authors: [{ name: 'Ashirwad Hotel' }],
  creator: 'Ashirwad Hotel',
  publisher: 'Ashirwad Hotel',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://hotelashirwadlodging.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Ashirwad Hotel | Ghodegaon Pune – Near Manchar & Bhimashankar',
    description: 'Experience luxury and comfort at Ashirwad Hotel in Ghodegaon, Pune. Perfect location near Manchar & Bhimashankar.',
    url: 'https://hotelashirwadlodging.com',
    siteName: 'Ashirwad Hotel',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        width: 1200,
        height: 630,
        alt: 'Ashirwad Hotel - Luxury Accommodation in Ghodegaon, Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashirwad Hotel | Ghodegaon Pune',
    description: 'Experience luxury and comfort at Ashirwad Hotel in Ghodegaon, Pune.',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

