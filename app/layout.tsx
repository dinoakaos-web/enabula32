import './globals.css'
import Link from 'next/link'

export const metadata = { title: 'Enabula', description: 'Enabula — visual AI studio' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          <header className="header">
            <div>
              <h1 className="text-2xl font-bold">Enabula.AI</h1>
              <div className="small">Creative studio powered by AI</div>
            </div>
            <nav className="small">
              <Link href="/">Home</Link> · <Link href="/studio">Studio</Link> · <Link href="/moodboards">Moodboards</Link>
            </nav>
          </header>

          <main>{children}</main>

          <footer className="small" style={{marginTop:24}}>© Enabula — Prototype</footer>
        </div>
      </body>
    </html>
  )
}
