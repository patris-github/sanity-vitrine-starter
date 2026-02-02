import { defineType, defineField } from 'sanity'
import { Settings } from 'lucide-react'

export default defineType({
  name: 'siteSettings',
  title: 'Paramètres du site',
  type: 'document',
  icon: Settings,
  groups: [
    { name: 'general', title: 'Général', default: true },
    { name: 'contact', title: 'Contact' },
    { name: 'social', title: 'Réseaux sociaux' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Général
    defineField({
      name: 'siteName',
      title: 'Nom du site',
      type: 'string',
      group: 'general',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      group: 'general',
    }),

    // Contact
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'contact',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'phone',
      title: 'Téléphone',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),
    defineField({
      name: 'openingHours',
      title: 'Horaires d\'ouverture',
      type: 'text',
      rows: 4,
      group: 'contact',
    }),

    // Réseaux sociaux
    defineField({
      name: 'socialLinks',
      title: 'Réseaux sociaux',
      type: 'array',
      group: 'social',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Réseau',
              type: 'string',
              options: {
                list: [
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Twitter/X', value: 'twitter' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'TikTok', value: 'tiktok' },
                ],
              },
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
            },
          ],
          preview: {
            select: { platform: 'platform', url: 'url' },
            prepare: ({ platform, url }) => ({
              title: platform,
              subtitle: url,
            }),
          },
        },
      ],
    }),

    // SEO
    defineField({
      name: 'seoTitle',
      title: 'Titre SEO par défaut',
      type: 'string',
      group: 'seo',
      description: 'Utilisé si une page n\'a pas de titre spécifique',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description SEO par défaut',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'seoImage',
      title: 'Image de partage par défaut',
      type: 'image',
      group: 'seo',
      description: 'Image utilisée lors du partage sur les réseaux sociaux',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Paramètres du site' }),
  },
})
