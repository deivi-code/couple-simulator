'use client'

import { motion } from 'framer-motion'

interface StatsProps {
  love: number
  tension: number
  chaos: number
}

export function Stats({ love, tension, chaos }: StatsProps) {
  const stats = [
    { label: 'Amor', value: love, emoji: '❤️', color: 'bg-[var(--love)]' },
    { label: 'Tensión', value: tension, emoji: '⚡', color: 'bg-[var(--tension)]' },
    { label: 'Caos', value: chaos, emoji: '🎭', color: 'bg-[var(--chaos)]' }
  ]

  return (
    <div className="flex justify-between gap-3 w-full max-w-md mx-auto">
      {stats.map(stat => (
        <motion.div
          key={stat.label}
          className="flex-1 flex flex-col items-center gap-1"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>{stat.emoji}</span>
            <span className="text-xs font-medium">{stat.label}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${stat.color} rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: `${stat.value}%` }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            />
          </div>
          <motion.span
            key={stat.value}
            className="text-lg font-bold"
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {stat.value}%
          </motion.span>
        </motion.div>
      ))}
    </div>
  )
}
