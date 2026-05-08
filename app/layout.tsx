import type { Metadata } from 'next'
import { Syne, Outfit, Geist_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Saurabh Kumar',
  description: 'Full-Stack Developer & AI Engineer building end-to-end LLM systems.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${geistMono.variable}`}
    >
      <body className="text-ink overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
