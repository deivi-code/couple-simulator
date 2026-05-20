'use client'

import { motion } from 'framer-motion'
import type { GameEvent } from '@/lib/events'

interface EventCardProps {
  event: GameEvent
  onSelect: (optionIndex: number) => void
  isLoading: boolean
}

export function EventCard({ event, onSelect, isLoading }: EventCardProps) {
  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="bg-card border border-border rounded-3xl p-6 shadow-xl">
        <motion.div
          className="text-center mb-6"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <span className="text-4xl mb-3 block">🎬</span>
          <h2 className="text-xl font-bold leading-relaxed text-balance">
            {event.situation}
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {event.options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => !isLoading && onSelect(index)}
              disabled={isLoading}
              className="w-full py-4 px-5 rounded-2xl bg-secondary hover:bg-secondary/80 
                         text-secondary-foreground font-medium text-left
                         transition-all duration-200 ease-out
                         disabled:opacity-50 disabled:cursor-not-allowed
                         active:scale-[0.98] border border-border/50
                         hover:border-primary/30 hover:shadow-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.08 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-2xl mr-3">{option.emoji}</span>
              <span>{option.text}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
