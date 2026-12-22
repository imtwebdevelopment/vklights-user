import source from './vklights-reference-catalog.json'

function decodeText(value = '') {
  if (typeof document === 'undefined') return value.replace(/&amp;/g, '&').replace(/&#8217;|&#039;/g, "'")
  const node = document.createElement('textarea')
  node.innerHTML = value
  return node.value
}

export const catalogProducts = source.products.map((product) => ({
  ...product,
  categories: product.categories || [],
  images: product.images || [],
}))

export const catalogCategories = source.categories.map((category) => ({
  ...category,
  name: decodeText(category.name),
}))

const rootOrder = ['cob-lights', 'general-lights', 'hanging-lights', 'nxt', 'outdoor-lights', 'premium-mirror-lights', 'profiles', 'strip-lights-accessories', 'surface-lights', 'track-lights']
const childOrder = {
  'cob-lights': ['cob-general-lights', 'cob-wall-washer', 'cob-water-resistant-lights', 'laser-lights', 'spot-lights'],
  'general-lights': ['back-lights', 'down-lights', 'panel-lights'],
  'outdoor-lights': ['base-light', 'bollard-gate-light', 'ceiling-light', 'foot-lights', 'wall-lights'],
  'premium-mirror-lights': ['led-batten', 'premium-wall-lights'],
  profiles: ['accessories', 'aluminium-profile', 'architectural-profile', 'black-profile'],
  'strip-lights-accessories': ['controllers-and-amplifiers', 'rope-lights-2', 'sensor', 'smps-drivers', 'strip-lights'],
  'surface-lights': ['surface-down-lights', 'surface-spot-lights', 'surface-wall-lights'],
  'track-lights': ['track-accessories', 'track-spot-lights'],
}

export function getRootCategories() {
  return [...catalogCategories.filter((category) => category.parent === 0)].sort((a, b) => rootOrder.indexOf(a.slug) - rootOrder.indexOf(b.slug))
}

export function getCategory(slug) {
  return catalogCategories.find((category) => category.slug === slug)
}

export function getCategoryChildren(category) {
  if (!category) return []
  const order = childOrder[category.slug] || []
  return catalogCategories.filter((item) => item.parent === category.id).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
}

export function getCategoryProducts(slug) {
  const category = getCategory(slug)
  if (!category) return []
  const childSlugs = getCategoryChildren(category).map((child) => child.slug)
  const targetSlugs = new Set([category.slug, ...childSlugs])
  return catalogProducts.filter((product) => product.categories.some((item) => targetSlugs.has(item.slug)))
}

export function getProduct(slug) {
  return catalogProducts.find((product) => product.slug === slug)
}

export function categoryHref(category) {
  return `/categories/${category.slug}`
}

export function productHref(product) {
  return `/product/${product.slug}`
}

function plainText(value = '') {
  if (!value) return ''
  if (typeof document === 'undefined') return value.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
  const node = document.createElement('div')
  node.innerHTML = value
  return (node.textContent || '').replace(/\s+/g, ' ').trim()
}

// Shape a catalogue product into the line-item metadata shown in the quote workflow.
export function quoteItemFromProduct(product, image = product.images?.[0]) {
  const meta = plainText(product.shortDescription || '').replace(/\s*[-–]\s*/g, ' \u2013 ')
  const firstCategory = product.categories?.[0]
  const resolvedCategory = firstCategory
    ? catalogCategories.find((category) => category.id === firstCategory.id || category.slug === firstCategory.slug)?.name || firstCategory.name
    : ''
  const category = resolvedCategory || 'Reference catalogue item'
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    image,
    category,
    variant: meta ? (meta.length > 52 ? `${meta.slice(0, 52).trim()}…` : meta) : '',
  }
}
