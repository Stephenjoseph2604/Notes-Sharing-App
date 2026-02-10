import React from 'react'
import { motion } from 'framer-motion'

const FloatingSphere = ({ className, delay = 0 }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      opacity: [0.6, 0.9, 0.6],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay,
    }}
    className={`absolute rounded-full blur-3xl ${className}`}
  />
)

export default FloatingSphere
