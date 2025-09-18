import React, { useEffect, useState } from 'react'
import { fetchProductById } from '../api'
import { Product } from '../hooks/useProducts'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductModal({ id, onClose }: { id: number | null, onClose: () => void }) {
  const [loading, setLoading] = useState(false)
  const [product, setProduct] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    if (id == null) {
      setProduct(null)
      return
    }
    setLoading(true)
    setError(null)
    fetchProductById(id)
      .then((data) => { if (mounted) setProduct(data) })
      .catch((err) => { if (mounted) setError(err.message) })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [id])

  return (
    <AnimatePresence>
      {id != null && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white max-w-3xl w-full rounded-lg shadow-lg overflow-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between p-4 border-b">
              <h3 className="font-semibold">{product?.title ?? 'Product'}</h3>
              <button onClick={onClose} className="text-sm text-gray-600">Close</button>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                {loading && <div className="h-64 skeleton rounded" />}
                {product && (
                  <div className="space-y-2">
                    <img src={product.images?.[0]} alt={product.title} className="w-full h-56 object-cover rounded" />
                    <div className="flex gap-2 overflow-x-auto mt-2">
                      {product.images?.map((src) => (
                        <img key={src} src={src} className="h-16 w-16 object-cover rounded" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="md:col-span-2">
                {error && <div className="text-red-600">{error}</div>}
                {product && (
                  <div className="space-y-3">
                    <p className="text-gray-700">{product.description}</p>
                    <div className="flex gap-4 items-center">
                      <div>Brand: <strong>{product.brand}</strong></div>
                      <div>Category: <strong>{product.category}</strong></div>
                      <div>Stock: <strong>{product.stock}</strong></div>
                    </div>
                    <div>Rating: <strong>{product.rating}</strong></div>
                    <div className="text-2xl font-bold">₹{product.price}</div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
