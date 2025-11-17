import { Inter } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

export const metadata = {
  title: 'Mauricio Soto - Full-Stack Developer & Systems Engineer',
  description: 'Portafolio de Mauricio Soto - Desarrollador Full-Stack e Ingeniero de Sistemas especializado en Web, Mobile, Machine Learning e IA',
  icons: {
    icon: '/assets/images/logo.png',
    apple: '/assets/images/logo.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.variable}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}
