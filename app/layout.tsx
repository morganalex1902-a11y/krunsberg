import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Krunsberg Property Services - Premium Home Renovations',
  description:
    'Premium property services specializing in exterior upgrades, interior remodels, landscaping, and home additions. View our portfolio of completed projects.',
  generator: 'v0.app',
  openGraph: {
    title: 'Krunsberg Property Services',
    description: 'Premium home renovations and property services',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
