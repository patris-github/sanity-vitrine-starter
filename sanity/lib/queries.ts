import { groq } from 'next-sanity'
import { client, getClient } from './client'

// ============================================
// SITE SETTINGS
// ============================================

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    logo {
      asset->,
      alt
    },
    email,
    phone,
    address,
    openingHours,
    socialLinks[] {
      platform,
      url
    },
    seoTitle,
    seoDescription,
    seoImage {
      asset->
    }
  }
`

export async function getSiteSettings() {
  return client.fetch(siteSettingsQuery)
}

// ============================================
// HOMEPAGE
// ============================================

export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    heroTitle,
    heroSubtitle,
    heroImage {
      asset->,
      alt
    },
    heroCta,
    heroCtaSecondary,
    aboutTitle,
    aboutText,
    aboutImage {
      asset->,
      alt
    },
    aboutStats,
    ctaTitle,
    ctaText,
    ctaButton,
    seoTitle,
    seoDescription
  }
`

export async function getHomepage() {
  return client.fetch(homepageQuery)
}

// ============================================
// SERVICES
// ============================================

export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    fullDescription,
    icon,
    image {
      asset->,
      alt
    },
    features,
    price,
    featured
  }
`

export const featuredServicesQuery = groq`
  *[_type == "service" && featured == true] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    icon,
    image {
      asset->,
      alt
    },
    price
  }
`

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    fullDescription,
    icon,
    image {
      asset->,
      alt
    },
    features,
    price
  }
`

export async function getServices() {
  return client.fetch(servicesQuery)
}

export async function getFeaturedServices() {
  return client.fetch(featuredServicesQuery)
}

export async function getServiceBySlug(slug: string) {
  return client.fetch(serviceBySlugQuery, { slug })
}

// ============================================
// REALISATIONS
// ============================================

export const realisationsQuery = groq`
  *[_type == "realisation"] | order(order asc, date desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    tags,
    client,
    date,
    mainImage {
      asset->,
      alt
    },
    featured
  }
`

export const featuredRealisationsQuery = groq`
  *[_type == "realisation" && featured == true] | order(order asc, date desc) [0...6] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    mainImage {
      asset->,
      alt
    }
  }
`

export const realisationBySlugQuery = groq`
  *[_type == "realisation" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    challenge,
    solution,
    results,
    content,
    category,
    tags,
    client,
    date,
    projectUrl,
    mainImage {
      asset->,
      alt
    },
    gallery[] {
      asset->,
      alt,
      caption
    },
    video,
    testimonial,
    seoTitle,
    seoDescription
  }
`

export const realisationsByCategory = groq`
  *[_type == "realisation" && category == $category] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    mainImage {
      asset->,
      alt
    }
  }
`

export async function getRealisations() {
  return client.fetch(realisationsQuery)
}

export async function getFeaturedRealisations() {
  return client.fetch(featuredRealisationsQuery)
}

export async function getRealisationBySlug(slug: string) {
  return client.fetch(realisationBySlugQuery, { slug })
}

export async function getRealisationsByCategory(category: string) {
  return client.fetch(realisationsByCategory, { category })
}

// ============================================
// PAGES
// ============================================

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    heroTitle,
    heroImage {
      asset->,
      alt
    },
    content,
    seoTitle,
    seoDescription
  }
`

export async function getPageBySlug(slug: string) {
  return client.fetch(pageBySlugQuery, { slug })
}

// ============================================
// UTILS - Pour sitemap et paths statiques
// ============================================

export async function getAllServiceSlugs() {
  return client.fetch(groq`*[_type == "service"].slug.current`)
}

export async function getAllRealisationSlugs() {
  return client.fetch(groq`*[_type == "realisation"].slug.current`)
}

export async function getAllPageSlugs() {
  return client.fetch(groq`*[_type == "page"].slug.current`)
}
