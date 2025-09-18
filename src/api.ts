import axios from 'axios'

export const API_BASE = 'https://dummyjson.com'

export async function fetchProducts(limit = 12, skip = 0) {
  const res = await axios.get(`${API_BASE}/products`, {
    params: { limit, skip },
  })
  return res.data
}

export async function fetchProductById(id: number) {
  const res = await axios.get(`${API_BASE}/products/${id}`)
  return res.data
}

export async function fetchCategories() {
  const res = await axios.get(`${API_BASE}/products/categories`)
  return res.data
}

export async function fetchProductsByCategory(category: string, limit = 100, skip = 0) {
  const res = await axios.get(`${API_BASE}/products/category/${encodeURIComponent(category)}`, {
    params: { limit, skip },
  })
  return res.data
}
