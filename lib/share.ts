import type { GameState } from './state'

export function encodeStateToUrl(state: GameState): string {
  const params = new URLSearchParams({
    love: state.love.toString(),
    tension: state.tension.toString(),
    chaos: state.chaos.toString(),
    event: state.eventId.toString()
  })
  return `?${params.toString()}`
}

export function decodeStateFromUrl(searchParams: URLSearchParams): Partial<GameState> | null {
  const love = searchParams.get('love')
  const tension = searchParams.get('tension')
  const chaos = searchParams.get('chaos')
  const event = searchParams.get('event')

  if (!love && !tension && !chaos && !event) {
    return null
  }

  return {
    love: love ? Math.max(0, Math.min(100, parseInt(love, 10))) : undefined,
    tension: tension ? Math.max(0, Math.min(100, parseInt(tension, 10))) : undefined,
    chaos: chaos ? Math.max(0, Math.min(100, parseInt(chaos, 10))) : undefined,
    eventId: event ? parseInt(event, 10) : undefined
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
      document.body.removeChild(textarea)
      return true
    } catch {
      document.body.removeChild(textarea)
      return false
    }
  }
}

export function generateShareText(state: GameState): string {
  return `Mi relación en RELATIO:\n❤️ Amor: ${state.love}%\n⚡ Tensión: ${state.tension}%\n🎭 Caos: ${state.chaos}%\n\n¿Puedes hacerlo mejor? 👇`
}
