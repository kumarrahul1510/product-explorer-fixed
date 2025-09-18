import { useEffect, useMemo, useState } from 'react'
import { fetchProducts, fetchProductsByCategory, fetchCategories } from '../api'

export type Product = {
  id: number
  title: string
  description: string
  price: number
  images: string[]
  thumbnail: string
  rating: number
  stock: number
  brand: string
  category: string
}

export type Category = {
  slug: string
  name: string
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [categories, setCategories] = useState<Category[]>([])

  const [limit] = useState(12)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const [category, setCategory] = useState<string | null>(null)

  // ✅ Normalize categories into { slug, name }
  useEffect(() => {
    let mounted = true
    fetchCategories()
      .then((c) => {
        if (mounted) {
          const list =
            Array.isArray(c) && typeof c[0] === 'object'
              ? c.map((cat: any) => ({ slug: cat.slug, name: cat.name }))
              : c.map((slug: string) => ({
                  slug,
                  name: slug.charAt(0).toUpperCase() + slug.slice(1),
                }))
          setCategories(list)
        }
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    const skip = page * limit
    const fetcher = category
      ? fetchProductsByCategory(category, 100, skip)
      : fetchProducts(limit, skip)

    fetcher
      .then((data: any) => {
        if (!mounted) return
        const list = data.products ?? data.products
        setProducts(list)
        setTotal(data.total ?? list.length)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message || 'Failed to load products')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [page, limit, category])

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / limit)),
    [total, limit]
  )

  return {
    products,
    loading,
    error,
    categories,
    page,
    setPage,
    totalPages,
    setCategory,
    category,
    limit,
    total,
    setTotal,
  }
}
