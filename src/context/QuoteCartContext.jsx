import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const QuoteCartContext = createContext(null)
const STORAGE_KEY = 'vk-quote-cart'

export function normalizeQuoteItems(raw) {
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw || '[]') : raw
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && item.id !== undefined && item.id !== null)
      .map((item) => {
        const qty = Math.floor(Number(item.qty))
        return { ...item, qty: Number.isFinite(qty) && qty > 0 ? qty : 1 }
      })
  } catch {
    return []
  }
}

export function QuoteCartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return normalizeQuoteItems(window.localStorage.getItem(STORAGE_KEY)) } catch { return [] }
  })

  useEffect(() => {
    try {
      if (items.length) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
      else window.localStorage.removeItem(STORAGE_KEY)
    } catch { /* storage may be unavailable (private mode / quota) */ }
  }, [items])

  const addItem = (product) => setItems((current) => {
    const addedQty = Math.max(1, Math.floor(Number(product.qty) || 1))
    if (current.some((item) => item.id === product.id)) {
      return current.map((item) => item.id === product.id ? { ...item, ...product, qty: (item.qty || 1) + addedQty } : item)
    }
    return [...current, { ...product, qty: addedQty }]
  })

  const changeQty = (id, delta) => setItems((current) => current
    .map((item) => item.id === id ? { ...item, qty: (item.qty || 1) + delta } : item)
    .filter((item) => item.qty > 0))

  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id))
  const clear = () => setItems([])

  const totalQuantity = useMemo(() => items.reduce((total, item) => total + (item.qty || 1), 0), [items])
  const value = useMemo(() => ({ items, addItem, removeItem, changeQty, clear, totalQuantity }), [items, totalQuantity])

  return <QuoteCartContext.Provider value={value}>{children}</QuoteCartContext.Provider>
}

export function useQuoteCart() {
  const value = useContext(QuoteCartContext)
  if (!value) throw new Error('useQuoteCart must be used inside QuoteCartProvider')
  return value
}
