'use client'

import { motion } from 'framer-motion'
import type { GameState } from '@/lib/state'
import { getRelationshipStatus } from '@/lib/state'

interface RelationshipSummaryProps {
  state: GameState
}

export function RelationshipSummary({ state }: RelationshipSummaryProps) {
  const status = getRelationshipStatus(state)

  return (
    <motion.div
      className="w-full max-w-md mx-auto text-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="bg-card/50 border border-border/50 rounded-2xl p-4">
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-2xl">{status.emoji}</span>
          <span className="font-bold text-lg">{status.status}</span>
        </div>
        <p className="text-sm text-muted-foreground">{status.description}</p>
      </div>
    </motion.div>
  )
}
