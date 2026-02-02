export const metadata = {
  title: 'Studio - Administration du site',
  description: 'Interface d\'administration du contenu',
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
