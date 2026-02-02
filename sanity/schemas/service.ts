import { defineType, defineField } from 'sanity'
import { Wrench } from 'lucide-react'

export default defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  icon: Wrench,
  fields: [
    defineField({
      name: 'title',
      title: 'Nom du service',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug URL',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Description courte',
      type: 'text',
      rows: 2,
      description: 'Affichée dans les cartes de service',
      validation: (Rule) => Rule.max(150),
    }),
    defineField({
      name: 'fullDescription',
      title: 'Description complète',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'icon',
      title: 'Icône',
      type: 'string',
      description: 'Nom de l\'icône Lucide (ex: Wrench, Heart, Star, Sparkles)',
      options: {
        list: [
          { title: 'Clé à molette', value: 'Wrench' },
          { title: 'Coeur', value: 'Heart' },
          { title: 'Étoile', value: 'Star' },
          { title: 'Étincelles', value: 'Sparkles' },
          { title: 'Cible', value: 'Target' },
          { title: 'Fusée', value: 'Rocket' },
          { title: 'Ampoule', value: 'Lightbulb' },
          { title: 'Palette', value: 'Palette' },
          { title: 'Code', value: 'Code' },
          { title: 'Utilisateurs', value: 'Users' },
        ],
      },
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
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
      name: 'features',
      title: 'Points clés',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Liste des avantages ou caractéristiques',
    }),
    defineField({
      name: 'price',
      title: 'Prix (optionnel)',
      type: 'string',
      description: 'Ex: "À partir de 500€" ou "Sur devis"',
    }),
    defineField({
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'featured',
      title: 'Mettre en avant',
      type: 'boolean',
      initialValue: false,
      description: 'Afficher ce service en priorité sur la page d\'accueil',
    }),
  ],
  orderings: [
    {
      title: 'Ordre manuel',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Nom A-Z',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'shortDescription',
      media: 'image',
      featured: 'featured',
    },
    prepare: ({ title, subtitle, media, featured }) => ({
      title: featured ? `⭐ ${title}` : title,
      subtitle,
      media,
    }),
  },
})
