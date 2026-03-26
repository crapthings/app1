import '@/app/globals.css'
import { AppProviders } from '@/app/providers'

export const metadata = {
  title: 'AI Company OS',
  description: 'AI Growth Copy Studio MVP'
}

export default function RootLayout ({ children }) {
  return (
    <html lang='en'>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
