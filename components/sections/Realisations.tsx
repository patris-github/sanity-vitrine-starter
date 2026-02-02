import Image from 'next/image'
import Link from 'next/link'
import { getImageUrl } from '@/sanity/lib/client'

interface Realisation {
  _id: string
  title: string
  slug: string
  excerpt?: string
  category?: string
  mainImage?: any
}

interface RealisationsProps {
  title?: string
  realisations: Realisation[]
  showViewAll?: boolean
}

export function Realisations({
  title = 'Nos Réalisations',
  realisations,
  showViewAll = true,
}: RealisationsProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {realisations.map((realisation) => (
            <Link
              key={realisation._id}
              href={`/realisations/${realisation.slug}`}
              className="group block"
            >
              <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  {realisation.mainImage ? (
                    <Image
                      src={getImageUrl(realisation.mainImage, { width: 600, height: 450 })!}
                      alt={realisation.mainImage?.alt || realisation.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">Pas d'image</span>
                    </div>
                  )}

                  {/* Category badge */}
                  {realisation.category && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium">
                      {realisation.category}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                    {realisation.title}
                  </h3>

                  {realisation.excerpt && (
                    <p className="text-gray-600 line-clamp-2">
                      {realisation.excerpt}
                    </p>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-12">
            <Link
              href="/realisations"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold"
            >
              Voir toutes nos réalisations
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
