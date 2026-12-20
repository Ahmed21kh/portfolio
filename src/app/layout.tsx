import type { Metadata } from 'next'
import './globals.css'

// Vercel exposes the production domain at build time; social crawlers need absolute image URLs
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const metadata: Metadata = {
  metadataBase: productionHost ? new URL(`https://${productionHost}`) : undefined,
  title: 'Ahmed Khaled | Full Stack Developer',
  description: 'Full Stack Developer with 4+ years of experience in Angular, React, Node.js and ASP.NET Core. Building multi-tenant SaaS platforms and enterprise ERP systems.',
  keywords: ['Full Stack Developer', 'Angular', 'React', 'Node.js', 'ASP.NET Core', 'TypeScript', 'SaaS', 'Cairo', 'Egypt'],
  authors: [{ name: 'Ahmed Khaled' }],
  openGraph: {
    title: 'Ahmed Khaled | Full Stack Developer',
    description: 'Building SaaS platforms and ERP systems with Angular, React, Node.js & .NET.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/logo.svg?v=2' }
}

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){document.documentElement.classList.add('dark')}})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{'[data-hero]{visibility:visible!important}'}</style>
        </noscript>
      </head>
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  )
}
