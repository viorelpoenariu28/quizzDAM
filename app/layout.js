import './globals.css'

export const metadata = {
  title: 'Android Quiz - Testează-ți cunoștințele',
  description: 'Quiz interactiv pentru dezvoltarea aplicațiilor Android. 135+ întrebări despre Activity, Fragments, SQLite, Firebase și multe altele.',
  keywords: 'android, quiz, dezvoltare, mobile, java, kotlin, examen',
  authors: [{ name: 'Android Quiz App' }],
  openGraph: {
    title: 'Android Quiz - Testează-ți cunoștințele',
    description: 'Quiz interactiv pentru dezvoltarea aplicațiilor Android',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f0f23" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
