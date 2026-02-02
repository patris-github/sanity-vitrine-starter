import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemas'

// Configuration du projet - À MODIFIER pour chaque client
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!

export default defineConfig({
  name: 'default',
  title: 'Mon Client', // ← Changer pour le nom du client

  projectId,
  dataset,

  basePath: '/studio', // Studio accessible sur /studio

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu du site')
          .items([
            // === SINGLETONS (documents uniques) ===
            S.listItem()
              .title('⚙️ Paramètres du site')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Paramètres du site')
              ),
            S.listItem()
              .title('🏠 Page d\'accueil')
              .child(
                S.document()
                  .schemaType('homepage')
                  .documentId('homepage')
                  .title('Page d\'accueil')
              ),

            S.divider(),

            // === COLLECTIONS ===
            S.listItem()
              .title('🛠️ Services')
              .schemaType('service')
              .child(
                S.documentTypeList('service')
                  .title('Services')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }])
              ),

            S.listItem()
              .title('🖼️ Réalisations')
              .schemaType('realisation')
              .child(
                S.documentTypeList('realisation')
                  .title('Réalisations')
                  .defaultOrdering([{ field: 'date', direction: 'desc' }])
              ),

            S.listItem()
              .title('📄 Pages')
              .schemaType('page')
              .child(S.documentTypeList('page').title('Pages')),
          ]),
    }),
    visionTool(), // Outil pour tester les requêtes GROQ
  ],

  schema: {
    types: schemaTypes,
  },

  // Personnalisation du studio (optionnel)
  // studio: {
  //   components: {
  //     logo: () => <img src="/logo.svg" alt="Logo" />,
  //   },
  // },
})
