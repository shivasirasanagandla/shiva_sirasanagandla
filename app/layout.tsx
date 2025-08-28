import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shiva Sirasanagandla - AI Portfolio',
  description: 'Professional AI-powered portfolio showcasing skills, experience, and projects',
  keywords: 'portfolio, developer, AI, machine learning, web development',
  authors: [{ name: 'Shiva Sirasanagandla' }],
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/shive.jpg',
    shortcut: '/shive.jpg',
    apple: '/shive.jpg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-dark-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
