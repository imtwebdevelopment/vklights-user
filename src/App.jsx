import Home from './pages/Home.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { lazy, Suspense } from 'react'
import { QuoteCartProvider } from './context/QuoteCartContext.jsx'

const ProductsPage = lazy(() => import('./pages/CatalogPages.jsx').then((module) => ({ default: module.ProductsPage })))
const CategoriesPage = lazy(() => import('./pages/CatalogPages.jsx').then((module) => ({ default: module.CategoriesPage })))
const CategoryPage = lazy(() => import('./pages/CatalogPages.jsx').then((module) => ({ default: module.CategoryPage })))
const ProductPage = lazy(() => import('./pages/CatalogPages.jsx').then((module) => ({ default: module.ProductPage })))
const NotFoundPage = lazy(() => import('./pages/CatalogPages.jsx').then((module) => ({ default: module.NotFoundPage })))
const AboutPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.ContactPage })))

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return <QuoteCartProvider><Home /></QuoteCartProvider>
  let page = <NotFoundPage />
  if (path === '/products') page = <ProductsPage />
  else if (path === '/categories') page = <CategoriesPage />
  else if (path.startsWith('/categories/')) page = <CategoryPage slug={decodeURIComponent(path.slice('/categories/'.length))} />
  else if (path.startsWith('/product/')) page = <ProductPage slug={decodeURIComponent(path.slice('/product/'.length))} />
  else if (path === '/about') page = <AboutPage />
  else if (path === '/contact') page = <ContactPage />
  return <QuoteCartProvider><Header /><Suspense fallback={<div className="vk-route-loading" role="status">Loading catalogue…</div>}><main className="vk-route-content">{page}</main></Suspense><Footer /></QuoteCartProvider>
}
