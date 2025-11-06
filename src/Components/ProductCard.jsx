import React from 'react'
import {motion} from 'framer-motion'

export function ProductCard({product,addToCart}) {
  return (
    <motion.div
    className = 'bg-white shadow-lg rounded-xl p-4 flex flex-col items-center hover:shadow-2xl transition'
    whileHover = {{scale: 1.05}}

    >
        <img src={product.img} alt={product.title}
        className='w-32 h-32 object-contain mb-3'
        />
        <h3
        className='text-center font-semibold text-gray-800 mb-2 line-clamp-2'
        >
            {product.title}
        </h3>
        <p
        className='text-blue-600 font-bold'
        >${product.price}</p>
        <button
        onClick={()=>addToCart(product)}
        className='mt-3 bg-green-500 text-white px-4 py-1.5 rounded-lg hover:bg-green-600 transition-all'
        >
            Add to Cart
        </button>

    </motion.div>
  )
}

export default ProductCard