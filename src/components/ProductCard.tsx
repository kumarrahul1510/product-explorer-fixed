import React from 'react'
import { Product } from '../hooks/useProducts'
import { motion } from 'framer-motion'

export default function ProductCard({ product, onClick }: { product: Product, onClick: (id: number) => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-lg shadow p-3 cursor-pointer flex flex-col"
      onClick={() => onClick(product.id)}
    >
      <div className="h-40 flex items-center justify-center overflow-hidden rounded">
        <img src={product.thumbnail || product.images[0]} alt={product.title} className="object-cover h-full w-full" />
      </div>
      <div className="mt-3 flex-1">
        <h3 className="font-medium text-sm">{product.title}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.brand}</p>
      </div>
      <div className="mt-3 text-lg font-semibold">₹{product.price}</div>
    </motion.div>
  )
}
