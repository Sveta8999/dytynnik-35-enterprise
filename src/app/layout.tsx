import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '../components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'dytynnik_web_site',
  description: 'Professional web development portfolio and project showcase. Custom website solutions tailored to your needs.',
  keywords: 'web development, portfolio, website design, custom solutions, projects',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'dytynnik_web_site - Web Development Portfolio',
    description: 'Professional web development portfolio and project showcase.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'dytynnik_web_site',
    description: 'Web Development Portfolio',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}