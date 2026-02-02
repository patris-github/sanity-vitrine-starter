import { defineType, defineField } from 'sanity'
import { Image } from 'lucide-react'

export default defineType({
  name: 'realisation',
  title: 'Réalisations',
  type: 'document',
  icon: Image,
  groups: [
    { name: 'content', title: 'Contenu', default: true },
    { name: 'media', title: 'Médias' },
    { name: 'meta', title: 'Métadonnées' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Contenu
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug URL',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Résumé',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Brève description affichée dans les listes',
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'challenge',
      title: 'Le défi',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Quel était le problème ou besoin du client ?',
    }),
    defineField({
      name: 'solution',
      title: 'La solution',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Comment avez-vous résolu ce défi ?',
    }),
    defineField({
      name: 'results',
      title: 'Résultats',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'content',
      description: 'Liste des résultats obtenus',
    }),
    defineField({
      name: 'content',
      title: 'Contenu détaillé',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Texte alternatif', type: 'string' },
            { name: 'caption', title: 'Légende', type: 'string' },
          ],
        },
      ],
      group: 'content',
    }),

    // Médias
    defineField({
      name: 'mainImage',
      title: 'Image principale',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      fields: [
        {
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Galerie',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Texte alternatif', type: 'string' },
            { name: 'caption', title: 'Légende', type: 'string' },
          ],
        },
      ],
      options: {
        layout: 'grid',
      },
    }),
    defineField({
      name: 'video',
      title: 'Vidéo (URL)',
      type: 'url',
      group: 'media',
      description: 'URL YouTube ou Vimeo',
    }),

    // Métadonnées
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      group: 'meta',
      options: {
        list: [
          { title: 'Site web', value: 'site-web' },
          { title: 'Application', value: 'application' },
          { title: 'Design graphique', value: 'design' },
          { title: 'Branding', value: 'branding' },
          { title: 'E-commerce', value: 'ecommerce' },
        ],
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'meta',
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'string',
      group: 'meta',
    }),
    defineField({
      name: 'date',
      title: 'Date de réalisation',
      type: 'date',
      group: 'meta',
      options: {
        dateFormat: 'MMMM YYYY',
      },
    }),
    defineField({
      name: 'projectUrl',
      title: 'URL du projet',
      type: 'url',
      group: 'meta',
      description: 'Lien vers le site ou projet en ligne',
    }),
    defineField({
      name: 'testimonial',
      title: 'Témoignage client',
      type: 'object',
      group: 'meta',
      fields: [
        { name: 'quote', title: 'Citation', type: 'text', rows: 3 },
        { name: 'author', title: 'Auteur', type: 'string' },
        { name: 'role', title: 'Fonction', type: 'string' },
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Mettre en avant',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
      description: 'Afficher sur la page d\'accueil',
    }),
    defineField({
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      group: 'meta',
      initialValue: 0,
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
  orderings: [
    {
      title: 'Date (récent)',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
    {
      title: 'Ordre manuel',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      client: 'client',
      category: 'category',
      media: 'mainImage',
      featured: 'featured',
    },
    prepare: ({ title, client, category, media, featured }) => ({
      title: featured ? `⭐ ${title}` : title,
      subtitle: [client, category].filter(Boolean).join(' • '),
      media,
    }),
  },
})
