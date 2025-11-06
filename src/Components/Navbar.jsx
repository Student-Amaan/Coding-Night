import React, { useContext } from 'react'
import {CartContext} from '../context/CartContext'
import { Link } from 'react-router-dom';

 export function Navbar() {
    const {cart} = useContext(CartContext)
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-blue-600 text-white shadow-lg">
      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/products" className="hover:underline">
          Products
        </Link>
        <Link to="/cart" className="relative">
          Cart
          <span className="ml-1 bg-white text-blue-600 px-2 py-0.5 rounded-full text-sm">
            {cart.length}
          </span>
        </Link>
      </div>
    </nav>
  );
}

// export default Navbar