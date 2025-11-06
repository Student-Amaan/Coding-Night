import React, { useContext } from 'react'
import {CartContext} from '../context/CartContext'
import { motion } from 'framer-motion';

function Cart() {
    const {cart,removeFromCart,clearCart} = useContext(CartContext);
    const total = cart.reduce((acc, i) => acc + i.price * i.qty,0)
  return (
    <motion.div
    className = 'p-6'
    initial = {{opacity: 0}}
    animate = {{opacity: 1}}
    >
        <h2 className='text-3xl font-bold mb-5'>Your Cart</h2>
        {cart.length === 0 ? (
            <p>Your cart is empty</p>
        ):(
            <>
                {cart.map ((item)=> (
                    <div key={item.id} className='bg-white p-4 rounded-lg shadow flex justify-between mb-3 items-center'>
                        <div className='flex i enter-gap-3'>
                            <img src={item.image} className='w-16 h-16 object-contain' />
                            <div>
                                <h4 className='font-semibold' 
                                >{item.title} </h4>
                                <p>${item.price}* {item.qty}</p>
                            </div>
                        </div>
                        <button
                        onClick={()=>removeFromCart(item.id)}
                        className='bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600'
                        >Remove</button>
                    </div>
                ))}
                <h3
                className='text-2xl font-bold mt-5'
                >Total: ${total.toFixed(2)}</h3>
                <button
                onClick={clearCart}
                className='mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700'>Clear Cart</button>
            </>
        )}
    </motion.div>
  )
}

export default Cart