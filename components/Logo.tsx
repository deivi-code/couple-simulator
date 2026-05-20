'use client'

import { motion } from 'framer-motion'

export function Logo() {
  return (
    <motion.div
      className="flex items-center justify-center gap-2"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="relative">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary"
        >
          {/* Two chat bubbles forming a heart-like shape */}
          <path
            d="M8 6C4.68629 6 2 8.68629 2 12C2 15.3137 4.68629 18 8 18H10L12 22L14 18H8C4.68629 18 2 15.3137 2 12C2 8.68629 4.68629 6 8 6Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M24 6C27.3137 6 30 8.68629 30 12C30 15.3137 27.3137 18 24 18H22L20 22L18 18H24C27.3137 18 30 15.3137 30 12C30 8.68629 27.3137 6 24 6Z"
            fill="currentColor"
          />
          <circle cx="8" cy="12" r="1.5" fill="var(--background)" />
          <circle cx="11" cy="12" r="1.5" fill="var(--background)" />
          <circle cx="21" cy="12" r="1.5" fill="var(--background)" />
          <circle cx="24" cy="12" r="1.5" fill="var(--background)" />
        </svg>
      </div>
      <span className="text-2xl font-bold tracking-tight">RELATIO</span>
    </motion.div>
  )
}
