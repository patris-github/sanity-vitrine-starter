import { defineType, defineField } from 'sanity'
import { Home } from 'lucide-react'

export default defineType({
  name: 'homepage',
  title: 'Page d\'accueil',
  type: 'document',
  icon: Home,
  groups: [
    { name: 'hero', title: 'Hero (En-tête)', default: true },
    { name: 'about', title: 'À propos' },
    { name: 'cta', title: 'Appel à l\'action' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Hero Section
    defineField({
      name: 'heroTitle',
      title: 'Titre principal',
      type: 'string',
      group: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Sous-titre',
      type: 'text',
      rows: 2,
      group: 'hero',
    }),
    defineField({
      name: 'heroImage',
      title: 'Image de fond',
      type: 'image',
      group: 'hero',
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
      name: 'heroCta',
      title: 'Bouton principal',
      type: 'object',
      group: 'hero',
      fields: [
        { name: 'text', title: 'Texte', type: 'string' },
        { name: 'link', title: 'Lien', type: 'string' },
      ],
    }),
    defineField({
      name: 'heroCtaSecondary',
      title: 'Bouton secondaire (optionnel)',
      type: 'object',
      group: 'hero',
      fields: [
        { name: 'text', title: 'Texte', type: 'string' },
        { name: 'link', title: 'Lien', type: 'string' },
      ],
    }),

    // About Section
    defineField({
      name: 'aboutTitle',
      title: 'Titre de la section',
      type: 'string',
      group: 'about',
    }),
    defineField({
      name: 'aboutText',
      title: 'Texte de présentation',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'about',
    }),
    defineField({
      name: 'aboutImage',
      title: 'Image',
      type: 'image',
      group: 'about',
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
      name: 'aboutStats',
      title: 'Chiffres clés',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', title: 'Valeur', type: 'string' },
            { name: 'label', title: 'Label', type: 'string' },
          ],
          preview: {
            select: { value: 'value', label: 'label' },
            prepare: ({ value, label }) => ({
              title: `${value} - ${label}`,
            }),
          },
        },
      ],
    }),

    // CTA Section
    defineField({
      name: 'ctaTitle',
      title: 'Titre',
      type: 'string',
      group: 'cta',
    }),
    defineField({
      name: 'ctaText',
      title: 'Texte',
      type: 'text',
      rows: 2,
      group: 'cta',
    }),
    defineField({
      name: 'ctaButton',
      title: 'Bouton',
      type: 'object',
      group: 'cta',
      fields: [
        { name: 'text', title: 'Texte', type: 'string' },
        { name: 'link', title: 'Lien', type: 'string' },
      ],
    }),

    // SEO
    defineField({
      name: 'seoTitle',
      title: 'Titre SEO',
      type: 'string',
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description SEO',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (Rule) => Rule.max(160),
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Page d\'accueil' }),
  },
})
