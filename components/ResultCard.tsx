'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface ResultCardProps {
  response: string
  effect: { love: number; tension: number; chaos: number }
  onContinue: () => void
}

export function ResultCard({ response, effect, onContinue }: ResultCardProps) {
  const formatEffect = (value: number) => {
    if (value > 0) return `+${value}`
    return value.toString()
  }

  const getEffectColor = (value: number, type: 'love' | 'tension' | 'chaos') => {
    if (type === 'love') {
      return value > 0 ? 'text-green-400' : 'text-red-400'
    }
    if (type === 'tension' || type === 'chaos') {
      return value > 0 ? 'text-amber-400' : 'text-green-400'
    }
    return 'text-foreground'
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="w-full max-w-md mx-auto"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="bg-card border border-border rounded-3xl p-6 shadow-xl">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-4xl mb-4 block">📖</span>
            <p className="text-lg leading-relaxed text-balance">
              {response}
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center gap-4 mb-6 py-3 px-4 bg-secondary/50 rounded-2xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-1">
              <span>❤️</span>
              <span className={`font-bold ${getEffectColor(effect.love, 'love')}`}>
                {formatEffect(effect.love)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span>⚡</span>
              <span className={`font-bold ${getEffectColor(effect.tension, 'tension')}`}>
                {formatEffect(effect.tension)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span>🎭</span>
              <span className={`font-bold ${getEffectColor(effect.chaos, 'chaos')}`}>
                {formatEffect(effect.chaos)}
              </span>
            </div>
          </motion.div>

          <motion.button
            onClick={onContinue}
            className="w-full py-4 px-6 rounded-2xl bg-primary text-primary-foreground 
                       font-bold text-lg transition-all duration-200
                       hover:opacity-90 active:scale-[0.98]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Siguiente situación 🔄
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
