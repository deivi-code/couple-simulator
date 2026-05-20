import { Suspense } from 'react'
import { Game } from '@/components/Game'

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-dvh bg-background flex items-center justify-center">
        <div className="text-4xl animate-pulse">💕</div>
      </div>
    }>
      <Game />
    </Suspense>
  )
}
