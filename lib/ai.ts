const fallbackResponses = [
  "La decisión ha sido tomada. Las consecuencias... están por verse.",
  "Un momento que quedará en la historia de la relación. Para bien o para mal.",
  "Has elegido con el corazón. O con el estómago. Difícil saberlo.",
  "Esta decisión define quién eres como pareja. Piénsalo.",
  "El universo ha tomado nota de esta elección. Y tu pareja también."
]

export function getFallbackResponse(): string {
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
}
