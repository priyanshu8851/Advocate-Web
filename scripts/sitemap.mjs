import {writeFileSync} from 'node:fs'
import {loadEnv} from 'vite'
import {navigation} from '../src/data/navigationData.js'
import {articles} from '../src/data/articlesData.js'
import {practiceAreas} from '../src/data/practiceAreasData.js'

const env = {...loadEnv('production',process.cwd(),'VITE_'),...process.env}
const origin = new URL(env.VITE_SITE_URL)
if (!['http:','https:'].includes(origin.protocol)) throw new Error('VITE_SITE_URL must be an HTTP(S) URL.')
const paths = [
  ...navigation.map(item => item.route), '/faq','/privacy-policy','/terms-and-conditions','/disclaimer',
  ...articles.map(item => `/legal-insights/${item.slug}`),
  ...practiceAreas.map(item => `/practice-areas/${item.slug}`),
]
const xml = paths.map(path => `  <url><loc>${new URL(path,origin).href}</loc></url>`).join('\n')
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xml}\n</urlset>\n`)
