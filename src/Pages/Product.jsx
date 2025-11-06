import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import {motion} from 'framer-motion'
import {ProductCard} from '../Components/ProductCard'

function Product() {
  const [product, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <motion.div
      className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {product.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </motion.div>
  );
}

export default Product;
