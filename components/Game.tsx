'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Logo'
import { Stats } from './Stats'
import { EventCard } from './EventCard'
import { ResultCard } from './ResultCard'
import { ShareButton } from './ShareButton'
import { RelationshipSummary } from './RelationshipSummary'
import { events, getRandomEvent, type GameEvent } from '@/lib/events'
import { initialState, applyEffect, type GameState } from '@/lib/state'

type GamePhase = 'playing' | 'result'

export function Game() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [state, setState] = useState<GameState>(() => {
    // Initialize from URL params if available
    const love = searchParams.get('love')
    const tension = searchParams.get('tension')
    const chaos = searchParams.get('chaos')
    const eventId = searchParams.get('event')
    
    if (love || tension || chaos || eventId) {
      return {
        love: love ? Math.max(0, Math.min(100, parseInt(love, 10))) : initialState.love,
        tension: tension ? Math.max(0, Math.min(100, parseInt(tension, 10))) : initialState.tension,
        chaos: chaos ? Math.max(0, Math.min(100, parseInt(chaos, 10))) : initialState.chaos,
        eventId: eventId ? parseInt(eventId, 10) : initialState.eventId,
        history: []
      }
    }
    return initialState
  })
  
  const [currentEvent, setCurrentEvent] = useState<GameEvent>(() => {
    const eventId = searchParams.get('event')
    if (eventId) {
      const found = events.find(e => e.id === parseInt(eventId, 10))
      if (found) return found
    }
    return getRandomEvent()
  })
  
  const [phase, setPhase] = useState<GamePhase>('playing')
  const [response, setResponse] = useState('')
  const [selectedEffect, setSelectedEffect] = useState({ love: 0, tension: 0, chaos: 0 })
  const [isLoading, setIsLoading] = useState(false)

  // Update URL when state changes
  const updateUrl = useCallback((newState: GameState, eventId: number) => {
    const params = new URLSearchParams({
      love: newState.love.toString(),
      tension: newState.tension.toString(),
      chaos: newState.chaos.toString(),
      event: eventId.toString()
    })
    router.replace(`?${params.toString()}`, { scroll: false })
  }, [router])

  const handleOptionSelect = async (optionIndex: number) => {
    const option = currentEvent.options[optionIndex]
    setIsLoading(true)
    setSelectedEffect(option.effect)

    // Apply effect to state
    const newStats = applyEffect(state, option.effect)
    const newState: GameState = {
      ...newStats,
      eventId: currentEvent.id,
      history: [...state.history, currentEvent.id]
    }
    setState(newState)
    updateUrl(newState, currentEvent.id)

    // Try AI response, fall back to local
    try {
      const res = await fetch('/api/generate-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation: currentEvent.situation,
          choice: option.text,
          effect: option.effect
        })
      })
      
      if (res.ok) {
        const data = await res.json()
        setResponse(data.response)
      } else {
        setResponse(option.fallbackResponse)
      }
    } catch {
      setResponse(option.fallbackResponse)
    }

    setIsLoading(false)
    setPhase('result')
  }

  const handleContinue = () => {
    const newEvent = getRandomEvent(state.history.slice(-5))
    setCurrentEvent(newEvent)
    setPhase('playing')
    
    const newState = { ...state, eventId: newEvent.id }
    setState(newState)
    updateUrl(newState, newEvent.id)
  }

  // Dynamic background based on emotional state
  const getBackgroundStyle = () => {
    const { love, tension, chaos } = state
    
    if (chaos >= 70) {
      return 'from-[#1a0a2e] via-[#16213e] to-[#0f0f23]'
    }
    if (tension >= 70) {
      return 'from-[#2d1b2e] via-[#1e1425] to-[#0f0f23]'
    }
    if (love >= 70) {
      return 'from-[#2e1a1f] via-[#1e1418] to-[#0f0f23]'
    }
    return 'from-[#1a1625] via-[#151020] to-[#0f0f23]'
  }

  return (
    <div className={`min-h-dvh bg-gradient-to-b ${getBackgroundStyle()} transition-all duration-1000`}>
      <div className="container max-w-lg mx-auto px-4 py-6 flex flex-col min-h-dvh">
        {/* Header */}
        <header className="mb-6">
          <Logo />
        </header>

        {/* Stats */}
        <div className="mb-6">
          <Stats love={state.love} tension={state.tension} chaos={state.chaos} />
        </div>

        {/* Relationship Status */}
        <div className="mb-6">
          <RelationshipSummary state={state} />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {phase === 'playing' ? (
              <motion.div key="playing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EventCard
                  event={currentEvent}
                  onSelect={handleOptionSelect}
                  isLoading={isLoading}
                />
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ResultCard
                  response={response}
                  effect={selectedEffect}
                  onContinue={handleContinue}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Share Button */}
        <footer className="mt-6 pb-4">
          <ShareButton state={state} />
        </footer>
      </div>

      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-4xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              💫
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
