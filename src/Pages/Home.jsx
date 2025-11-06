// import React from 'react'
// import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


function Home() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-[80vh] text-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl font-extrabold text-blue-600 mb-6 max-w-lg">
        Welcome to react e-commerace
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-lg">
        Explore a verity of product s, add them to your cart,and experience a
        smooth a stylish shopping journey.
      </p>

      <Link
        to="/products"
        className="bg-blue-600 text-white px-6  py-3 rounded-full hover:bg-blue-700 transition-all"
      >
        Shop Now
      </Link>
    </motion.div>
  );
}

export default Home