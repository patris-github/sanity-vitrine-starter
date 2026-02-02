import siteSettings from './siteSettings'
import homepage from './homepage'
import service from './service'
import realisation from './realisation'
import page from './page'

export const schemaTypes = [
  // Singletons (documents uniques)
  siteSettings,
  homepage,
  // Collections
  service,
  realisation,
  page,
]
