import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import { getSiteSettings } from '@/sanity/lib/queries'
import '@/app/globals.css'

const inter = Inter({ subsets: ['latin'] })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: {
      default: settings?.seoTitle || 'Mon Site',
      template: `%s | ${settings?.siteName || 'Mon Site'}`,
    },
    description: settings?.seoDescription,
  }
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()

  return (
    <html lang="fr" className={inter.className}>
      <body className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
          <div className="container mx-auto px-4">
            <nav className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/" className="text-xl font-bold">
                {settings?.siteName || 'Mon Site'}
              </Link>

              {/* Navigation */}
              <ul className="hidden md:flex items-center gap-8">
                <li>
                  <Link
                    href="/"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/realisations"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Réalisations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Info */}
              <div>
                <h3 className="text-xl font-bold mb-4">
                  {settings?.siteName || 'Mon Site'}
                </h3>
                {settings?.address && (
                  <p className="text-gray-400 whitespace-pre-line">
                    {settings.address}
                  </p>
                )}
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-gray-400">
                  {settings?.email && (
                    <li>
                      <a
                        href={`mailto:${settings.email}`}
                        className="hover:text-white transition-colors"
                      >
                        {settings.email}
                      </a>
                    </li>
                  )}
                  {settings?.phone && (
                    <li>
                      <a
                        href={`tel:${settings.phone}`}
                        className="hover:text-white transition-colors"
                      >
                        {settings.phone}
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              {/* Social */}
              {settings?.socialLinks && settings.socialLinks.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Suivez-nous</h3>
                  <div className="flex gap-4">
                    {settings.socialLinks.map((social: any, index: number) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors capitalize"
                      >
                        {social.platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
              © {new Date().getFullYear()} {settings?.siteName}. Tous droits réservés.
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
