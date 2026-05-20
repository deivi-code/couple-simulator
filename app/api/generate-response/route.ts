import { google } from '@ai-sdk/google'
import { generateText } from 'ai'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { situation, choice, effect } = await request.json()

    const prompt = `Eres un narrador de situaciones de pareja humorísticas. 
Genera una respuesta breve (1-3 frases), con tono cotidiano, ligeramente absurdo, sin ser ofensivo. 
Describe la consecuencia emocional de la decisión del usuario.

Situación: ${situation}
Decisión del usuario: ${choice}
Efectos: Amor ${effect.love > 0 ? '+' : ''}${effect.love}, Tensión ${effect.tension > 0 ? '+' : ''}${effect.tension}, Caos ${effect.chaos > 0 ? '+' : ''}${effect.chaos}

Responde en español, máximo 2 frases, tono de comedia romántica con toques de drama absurdo.`

    const { text } = await generateText({
      model: google('gemini-2.0-flash'),
      prompt,
      maxTokens: 150
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error('AI Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
