import Image from 'next/image'
import Link from 'next/link'
import { getImageUrl } from '@/sanity/lib/client'

interface HeroProps {
  title: string
  subtitle?: string
  image?: any
  cta?: {
    text: string
    link: string
  }
  ctaSecondary?: {
    text: string
    link: string
  }
}

export function Hero({ title, subtitle, image, cta, ctaSecondary }: HeroProps) {
  const imageUrl = image ? getImageUrl(image, { width: 1920, quality: 85 }) : null

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background Image */}
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={image?.alt || title}
          fill
          priority
          className="object-cover"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-4xl mx-auto">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}

        {(cta || ctaSecondary) && (
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            {cta?.text && cta?.link && (
              <Link
                href={cta.link}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {cta.text}
              </Link>
            )}
            {ctaSecondary?.text && ctaSecondary?.link && (
              <Link
                href={ctaSecondary.link}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                {ctaSecondary.text}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
