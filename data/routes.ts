import { projets } from './projets'

// Toutes les pages publiques : sert au prérendu et au sitemap.
export const pageRoutes: string[] = [
  '/',
  '/methode',
  '/cv',
  ...projets.map((p) => `/projets/${p.slug}`),
]
