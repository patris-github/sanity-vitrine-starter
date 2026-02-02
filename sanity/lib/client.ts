import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Activé en production pour de meilleures performances
  perspective: 'published',
})

// Client pour les previews (données non publiées)
export const previewClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'previewDrafts',
  token: process.env.SANITY_API_READ_TOKEN,
})

// Helper pour choisir le bon client
export const getClient = (preview?: boolean) => (preview ? previewClient : client)

// Builder d'URLs pour les images
const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Helper pour générer une URL d'image optimisée
export function getImageUrl(
  source: any,
  options?: {
    width?: number
    height?: number
    quality?: number
    format?: 'webp' | 'jpg' | 'png'
  }
) {
  if (!source) return null

  let imageBuilder = builder.image(source)

  if (options?.width) imageBuilder = imageBuilder.width(options.width)
  if (options?.height) imageBuilder = imageBuilder.height(options.height)
  if (options?.quality) imageBuilder = imageBuilder.quality(options.quality)
  if (options?.format) imageBuilder = imageBuilder.format(options.format)

  return imageBuilder.auto('format').url()
}
