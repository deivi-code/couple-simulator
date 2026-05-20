'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { copyToClipboard, generateShareText } from '@/lib/share'
import type { GameState } from '@/lib/state'

interface ShareButtonProps {
  state: GameState
}

export function ShareButton({ state }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
    const shareUrl = `${baseUrl}?love=${state.love}&tension=${state.tension}&chaos=${state.chaos}&event=${state.eventId}`
    const shareText = generateShareText(state)
    
    // Try native share first (mobile)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mi relación en RELATIO',
          text: shareText,
          url: shareUrl
        })
        return
      } catch {
        // User cancelled or error, fall back to clipboard
      }
    }
    
    // Fallback to clipboard
    const success = await copyToClipboard(shareUrl)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <motion.button
      onClick={handleShare}
      className="w-full max-w-md mx-auto py-4 px-6 rounded-2xl 
                 bg-gradient-to-r from-primary to-[var(--chaos)]
                 text-primary-foreground font-bold text-lg
                 shadow-lg shadow-primary/25
                 transition-all duration-200
                 hover:shadow-xl hover:shadow-primary/30
                 active:scale-[0.98]"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2"
          >
            <span>Copiado</span>
            <span className="text-xl">✓</span>
          </motion.span>
        ) : (
          <motion.span
            key="share"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2"
          >
            <span>🔥</span>
            <span>Compartir mi relación</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
