import {imageUrl} from '../../data/imagesData'
import {useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import {config} from '../../config/siteConfig'
import {advocate} from '../../data/advocateData'
export default function SEO({title, description}) {
  const {pathname} = useLocation()
  useEffect(() => {
    const pageTitle = title ? `${title} | ${advocate.firm_name}` : `${advocate.firm_name} | ${advocate.advocate_name}, Advocate`
    const pageDescription = description || `Explore the legal practice of ${advocate.firm_name}, led by Advocate ${advocate.advocate_name} in Delhi.`
    document.title = pageTitle
    const nodes = []
    function meta(attribute,key,content) {
      let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute,key)
        document.head.append(tag)
        nodes.push(tag)
      }
      tag.content = content
    }
    meta('name','description',pageDescription)
    meta('property','og:title',pageTitle)
    meta('property','og:description',pageDescription)
    meta('property','og:type','website')
    try {
      const url = new URL(pathname, config.siteUrl)
      if (['http:','https:'].includes(url.protocol)) {
        const canonical = document.createElement('link')
        canonical.rel = 'canonical'
        canonical.href = url.href
        document.head.append(canonical)
        nodes.push(canonical)
        meta('property','og:url',url.href)
        meta('property','og:image',new URL(imageUrl('library'),url.origin).href)
      }
    } catch {}
    return () => nodes.forEach(node => node.remove())
  }, [title, description, pathname])
  return null
}
