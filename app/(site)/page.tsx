import { Metadata } from 'next'
import { getHomepage, getFeaturedServices, getFeaturedRealisations, getSiteSettings } from '@/sanity/lib/queries'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { Realisations } from '@/components/sections/Realisations'

export async function generateMetadata(): Promise<Metadata> {
  const [homepage, settings] = await Promise.all([
    getHomepage(),
    getSiteSettings(),
  ])

  return {
    title: homepage?.seoTitle || settings?.seoTitle || 'Accueil',
    description: homepage?.seoDescription || settings?.seoDescription,
  }
}

export default async function HomePage() {
  const [homepage, services, realisations] = await Promise.all([
    getHomepage(),
    getFeaturedServices(),
    getFeaturedRealisations(),
  ])

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={homepage?.heroTitle || 'Bienvenue'}
        subtitle={homepage?.heroSubtitle}
        image={homepage?.heroImage}
        cta={homepage?.heroCta}
        ctaSecondary={homepage?.heroCtaSecondary}
      />

      {/* About Section */}
      {homepage?.aboutTitle && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {homepage.aboutTitle}
                </h2>
                {/* Portable Text would go here - simplified for template */}
                <div className="prose prose-lg">
                  {/* <PortableText value={homepage.aboutText} /> */}
                  <p className="text-gray-600">
                    Contenu à propos...
                  </p>
                </div>

                {/* Stats */}
                {homepage.aboutStats && homepage.aboutStats.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6">
                    {homepage.aboutStats.map((stat: any, index: number) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-blue-600">
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {homepage.aboutImage && (
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  {/* Image would go here */}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {services && services.length > 0 && (
        <Services services={services} />
      )}

      {/* Realisations Section */}
      {realisations && realisations.length > 0 && (
        <Realisations realisations={realisations} />
      )}

      {/* CTA Section */}
      {homepage?.ctaTitle && (
        <section className="py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {homepage.ctaTitle}
            </h2>
            {homepage.ctaText && (
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                {homepage.ctaText}
              </p>
            )}
            {homepage.ctaButton?.text && homepage.ctaButton?.link && (
              <a
                href={homepage.ctaButton.link}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                {homepage.ctaButton.text}
              </a>
            )}
          </div>
        </section>
      )}
    </>
  )
}
