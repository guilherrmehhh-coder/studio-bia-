import './globals.css'
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://studio-beatriz-cordeiro.abacus.ai'),
  title: 'Studio Beatriz Cordeiro | Beleza & Elegância',
  description: 'Estúdio de beleza especializado em design de sobrancelhas, micropigmentação e unhas artísticas. Transforme sua beleza com a Beatriz Cordeiro.',
  keywords: ['sobrancelhas', 'micropigmentação', 'unhas artísticas', 'manicure', 'beleza', 'estética', 'São Paulo'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Studio Beatriz Cordeiro | Beleza & Elegância',
    description: 'Estúdio de beleza especializado em design de sobrancelhas, micropigmentação e unhas artísticas.',
    images: ['/og-image.png'],
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={montserrat.className}>
        {children}
      </body>
    </html>
  )
}
