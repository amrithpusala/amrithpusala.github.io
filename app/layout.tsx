import type { Metadata } from 'next'
import './globals.css'

const description =
  'CS + math at Purdue. Research, experience, and projects.'

export const metadata: Metadata = {
  metadataBase: new URL('https://amrithpusala.dev'),
  title: 'Amrith Pusala',
  description,
  openGraph: {
    title: 'Amrith Pusala',
    description,
    type: 'website',
    url: 'https://amrithpusala.dev',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Amrith Pusala' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amrith Pusala',
    description,
    images: ['/og.png'],
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230c0c0c'/><text x='50' y='67' font-family='ui-monospace,Menlo,monospace' font-size='52' font-weight='600' letter-spacing='-3' text-anchor='middle' fill='%23ededed'>ap</text></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
