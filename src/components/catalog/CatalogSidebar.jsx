import { categoryHref, getCategoryChildren, getRootCategories } from '../../data/catalog.js'

export default function CatalogSidebar({ activeSlug }) {
  const roots = getRootCategories()
  return <aside className="vk-catalog-sidebar" aria-label="Product categories">
    <h2>Categories</h2>
    <nav>
      {roots.map((root) => <div className="vk-catalog-sidebar-group" key={root.id}>
        <a className={activeSlug === root.slug ? 'is-active' : ''} href={categoryHref(root)}>{root.name}<span>{root.count}</span></a>
        {getCategoryChildren(root).length > 0 && <ul>{getCategoryChildren(root).map((child) => <li key={child.id}><a className={activeSlug === child.slug ? 'is-active' : ''} href={categoryHref(child)}>{child.name}<span>{child.count}</span></a></li>)}</ul>}
      </div>)}
    </nav>
  </aside>
}
