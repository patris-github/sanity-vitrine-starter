import Image from 'next/image'
import Link from 'next/link'
import { getImageUrl } from '@/sanity/lib/client'
import * as Icons from 'lucide-react'

interface Service {
  _id: string
  title: string
  slug: string
  shortDescription: string
  icon?: string
  image?: any
  price?: string
}

interface ServicesProps {
  title?: string
  services: Service[]
  showViewAll?: boolean
}

export function Services({ title = 'Nos Services', services, showViewAll = true }: ServicesProps) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            // Dynamic icon rendering
            const IconComponent = service.icon
              ? (Icons as any)[service.icon]
              : Icons.Star

            return (
              <div
                key={service._id}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Icon or Image */}
                {service.image ? (
                  <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                    <Image
                      src={getImageUrl(service.image, { width: 400, height: 300 })!}
                      alt={service.image?.alt || service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : IconComponent ? (
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                ) : null}

                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>

                <p className="text-gray-600 mb-4">{service.shortDescription}</p>

                {service.price && (
                  <p className="text-lg font-bold text-blue-600 mb-4">
                    {service.price}
                  </p>
                )}

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  En savoir plus
                  <Icons.ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            )
          })}
        </div>

        {showViewAll && (
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors font-semibold"
            >
              Voir tous nos services
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
