export interface GameState {
  love: number
  tension: number
  chaos: number
  eventId: number
  history: number[]
}

export const initialState: GameState = {
  love: 50,
  tension: 30,
  chaos: 20,
  eventId: 1,
  history: []
}

export function clampStat(value: number): number {
  return Math.max(0, Math.min(100, value))
}

export function applyEffect(
  state: GameState,
  effect: { love: number; tension: number; chaos: number }
): Omit<GameState, 'eventId' | 'history'> {
  return {
    love: clampStat(state.love + effect.love),
    tension: clampStat(state.tension + effect.tension),
    chaos: clampStat(state.chaos + effect.chaos)
  }
}

export function getRelationshipStatus(state: GameState): {
  emoji: string
  status: string
  description: string
} {
  const { love, tension, chaos } = state
  
  if (love >= 80 && tension < 30 && chaos < 30) {
    return { emoji: "💕", status: "Romance de película", description: "Todo es perfecto. Sospechosamente perfecto." }
  }
  if (love < 20) {
    return { emoji: "💔", status: "En crisis", description: "Houston, tenemos un problema." }
  }
  if (chaos >= 80) {
    return { emoji: "🌪️", status: "Caos total", description: "Nadie sabe qué está pasando. Ni ustedes." }
  }
  if (tension >= 80) {
    return { emoji: "⚡", status: "Tensión máxima", description: "Se puede cortar el aire con un cuchillo." }
  }
  if (love >= 60 && chaos >= 50) {
    return { emoji: "🎢", status: "Montaña rusa", description: "Intenso pero nunca aburrido." }
  }
  if (tension >= 50 && love >= 50) {
    return { emoji: "🔥", status: "Pasional", description: "Del amor al drama en 3 segundos." }
  }
  if (love >= 50 && tension < 40 && chaos < 40) {
    return { emoji: "☀️", status: "Estable", description: "Una relación sana. Qué raro." }
  }
  if (tension >= 50 && love < 40) {
    return { emoji: "🥶", status: "Guerra fría", description: "Silencio incómodo. Mucho silencio incómodo." }
  }
  return { emoji: "🤷", status: "Complicado", description: "Es complicado. Literalmente." }
}
