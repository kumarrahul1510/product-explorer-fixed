import { useState, useMemo } from 'react'
import { useProducts } from './hooks/useProducts'
import ProductCard from './components/ProductCard'
import ProductModal from './components/ProductModal'

function App() {
  const {
    products,
    loading,
    error,
    categories,
    page,
    setPage,
    totalPages,
    setCategory,
    category,
  } = useProducts()

  const [selected, setSelected] = useState<number | null>(null)
  const [search, setSearch] = useState('') // ✅ search state
  const [sort, setSort] = useState('') // ✅ sort state

  // ✅ Apply search + sort filters
  const filteredProducts = useMemo(() => {
    let list = [...products]

    // Search filter
    if (search.trim()) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.brand.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sorting
    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    } else if (sort === 'rating-desc') {
      list.sort((a, b) => b.rating - a.rating)
    }

    return list
  }, [products, search, sort])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Product Explorer</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-center mb-4 gap-4">
        {/* Category Dropdown */}
        <select
          className="border rounded px-2 py-1"
          onChange={(e) => setCategory(e.target.value || null)}
          value={category ?? ''}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search by name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-1 w-full sm:w-64"
        />

        {/* ✅ Sort Dropdown */}
        <select
          className="border rounded px-2 py-1"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating-desc">Rating: High → Low</option>
        </select>
      </div>

      {/* Loading/Error */}
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* No products */}
      {!loading && !error && filteredProducts.length === 0 && (
        <p className="text-center text-gray-600 mt-6">
          No products found matching your filters.
        </p>
      )}

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} onClick={() => setSelected(p.id)} />
        ))}
      </div>

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="flex justify-center items-center mt-6 gap-4">
          <button
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span>
            Page {page + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
            disabled={page >= totalPages - 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Modal */}
      {selected && (
  <ProductModal
    id={selected}
    onClose={() => setSelected(null)}
  />
)}

    </div>
  )
}

export default App
