import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Vertare - Outsourcing de TI | Profissionais Especializados',
  description: 'Soluções de outsourcing de TI com profissionais altamente qualificados. Reduza custos e otimize seus recursos com a Vertare.',
  keywords: 'outsourcing, outsourcing TI, terceirização TI, profissionais TI, infraestrutura TI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
