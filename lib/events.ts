export interface GameEvent {
  id: number
  situation: string
  options: {
    emoji: string
    text: string
    effect: {
      love: number
      tension: number
      chaos: number
    }
    fallbackResponse: string
  }[]
}

export const events: GameEvent[] = [
  {
    id: 1,
    situation: "Tu pareja te dice: 'Elige tú la película'",
    options: [
      {
        emoji: "🍿",
        text: "Documental de 3 horas",
        effect: { love: -10, tension: 5, chaos: 15 },
        fallbackResponse: "Has elegido documental de 3 horas. Se ha aceptado... pero la relación ha perdido temperatura emocional."
      },
      {
        emoji: "😐",
        text: "Lo que tú quieras",
        effect: { love: -5, tension: 20, chaos: 5 },
        fallbackResponse: "La pelota vuelve a su cancha. La tensión aumenta. Nadie toma decisiones aquí."
      },
      {
        emoji: "💀",
        text: "La trilogía del Señor de los Anillos extendida",
        effect: { love: 5, tension: 15, chaos: 30 },
        fallbackResponse: "11 horas de cine. La relación está en modo supervivencia. Pero hay palomitas."
      },
      {
        emoji: "🧠",
        text: "Crear un Excel con puntuaciones de películas",
        effect: { love: -15, tension: -5, chaos: 40 },
        fallbackResponse: "Has optimizado la elección de películas. Tu pareja cuestiona sus decisiones de vida."
      }
    ]
  },
  {
    id: 2,
    situation: "Es domingo y tu pareja pregunta: '¿Qué hacemos hoy?'",
    options: [
      {
        emoji: "🛋️",
        text: "Quedarnos en casa",
        effect: { love: 10, tension: -5, chaos: -10 },
        fallbackResponse: "Un domingo tranquilo. La relación respira. Netflix observa."
      },
      {
        emoji: "🏃",
        text: "Ir al gym juntos",
        effect: { love: 5, tension: 10, chaos: 5 },
        fallbackResponse: "Correr juntos suena romántico hasta que uno va más rápido que el otro."
      },
      {
        emoji: "🍳",
        text: "Cocinar algo elaborado",
        effect: { love: 15, tension: 15, chaos: 20 },
        fallbackResponse: "4 horas después, la cocina parece zona de guerra pero el risotto está perfecto."
      },
      {
        emoji: "🎲",
        text: "Jugar al Monopoly",
        effect: { love: -20, tension: 40, chaos: 50 },
        fallbackResponse: "El Monopoly ha destruido más relaciones que la distancia. Suerte."
      }
    ]
  },
  {
    id: 3,
    situation: "Tu pareja llega a casa de mal humor. ¿Qué haces?",
    options: [
      {
        emoji: "🤗",
        text: "Darle un abrazo",
        effect: { love: 20, tension: -15, chaos: -5 },
        fallbackResponse: "A veces un abrazo vale más que mil palabras. Hoy era ese día."
      },
      {
        emoji: "🤔",
        text: "Preguntar qué pasó",
        effect: { love: 5, tension: 5, chaos: 10 },
        fallbackResponse: "Has abierto la caja de Pandora. Prepárate para 45 minutos de contexto."
      },
      {
        emoji: "🎮",
        text: "Dejarle espacio y jugar videojuegos",
        effect: { love: -5, tension: 10, chaos: 15 },
        fallbackResponse: "El espacio está bien. Que te vea jugando al FIFA mientras tanto, no tanto."
      },
      {
        emoji: "🍕",
        text: "Pedir pizza sin preguntar",
        effect: { love: 15, tension: -10, chaos: 5 },
        fallbackResponse: "Pizza: el lenguaje universal del amor. Has elegido sabiamente."
      }
    ]
  },
  {
    id: 4,
    situation: "Tu pareja dice: 'Tenemos que hablar'",
    options: [
      {
        emoji: "😰",
        text: "Repasar mentalmente todo lo malo que has hecho",
        effect: { love: 0, tension: 30, chaos: 20 },
        fallbackResponse: "Tu cerebro ha compilado un historial de errores desde 2019. La ansiedad está al máximo."
      },
      {
        emoji: "🧘",
        text: "Mantener la calma",
        effect: { love: 10, tension: -5, chaos: 0 },
        fallbackResponse: "Respirar. Escuchar. Resulta que solo quería hablar de vacaciones."
      },
      {
        emoji: "🏃",
        text: "Fingir que no escuchaste",
        effect: { love: -15, tension: 25, chaos: 30 },
        fallbackResponse: "Ignorar problemas nunca ha fallado. Espera, sí ha fallado. Siempre."
      },
      {
        emoji: "📊",
        text: "Pedir una agenda previa de la conversación",
        effect: { love: -10, tension: 15, chaos: 45 },
        fallbackResponse: "Has convertido la relación en una reunión de trabajo. RR.HH. está preocupado."
      }
    ]
  },
  {
    id: 5,
    situation: "Tu pareja pregunta: '¿Me veo bien con esto?'",
    options: [
      {
        emoji: "😍",
        text: "¡Te ves increíble!",
        effect: { love: 15, tension: -10, chaos: 0 },
        fallbackResponse: "Respuesta correcta. La paz reina en el hogar."
      },
      {
        emoji: "🤨",
        text: "Depende a dónde vamos",
        effect: { love: -5, tension: 20, chaos: 10 },
        fallbackResponse: "Has introducido variables en una ecuación que no las necesitaba."
      },
      {
        emoji: "🪞",
        text: "Espera, deja que mire de verdad",
        effect: { love: 5, tension: 15, chaos: 5 },
        fallbackResponse: "Tu evaluación seria ha generado más dudas que certezas."
      },
      {
        emoji: "📱",
        text: "Sacar el móvil para hacer una foto comparativa",
        effect: { love: -20, tension: 35, chaos: 40 },
        fallbackResponse: "Has aplicado el método científico al outfit. Los resultados no son prometedores."
      }
    ]
  },
  {
    id: 6,
    situation: "Es el cumpleaños de tu pareja y olvidaste comprar regalo",
    options: [
      {
        emoji: "💝",
        text: "Improvisar un regalo hecho a mano",
        effect: { love: 10, tension: 10, chaos: 15 },
        fallbackResponse: "Un cupón de 'masajes gratis' escrito en servilleta. Es el pensamiento lo que cuenta... ¿verdad?"
      },
      {
        emoji: "💳",
        text: "Pedir algo urgente por Amazon",
        effect: { love: -5, tension: 5, chaos: 20 },
        fallbackResponse: "Entrega en 2 horas. El capitalismo te ha salvado esta vez."
      },
      {
        emoji: "🎭",
        text: "Fingir que el regalo es 'una sorpresa que viene después'",
        effect: { love: 0, tension: 25, chaos: 30 },
        fallbackResponse: "Has comprado tiempo. Ahora tienes que inventar algo espectacular."
      },
      {
        emoji: "😭",
        text: "Confesar y pedir perdón dramáticamente",
        effect: { love: 5, tension: 15, chaos: 10 },
        fallbackResponse: "La honestidad brutal. A veces funciona. Hoy... más o menos."
      }
    ]
  },
  {
    id: 7,
    situation: "Tu pareja quiere adoptar un gato. Tú quieres un perro.",
    options: [
      {
        emoji: "🐱",
        text: "Aceptar el gato",
        effect: { love: 15, tension: -10, chaos: 5 },
        fallbackResponse: "Los gatos son independientes. Como tu opinión en esta relación."
      },
      {
        emoji: "🐕",
        text: "Insistir en el perro",
        effect: { love: -10, tension: 25, chaos: 15 },
        fallbackResponse: "La guerra del animal doméstico ha comenzado. No habrá ganadores."
      },
      {
        emoji: "🐹",
        text: "Proponer un hámster como compromiso",
        effect: { love: 0, tension: 10, chaos: 25 },
        fallbackResponse: "Nadie quería un hámster. Ahora nadie está contento. Democracia en acción."
      },
      {
        emoji: "🦎",
        text: "Escalar a un reptil exótico",
        effect: { love: -5, tension: 20, chaos: 45 },
        fallbackResponse: "Una iguana. Porque las decisiones de pareja necesitan más caos."
      }
    ]
  },
  {
    id: 8,
    situation: "Tu pareja cocinó algo y sabe... cuestionable",
    options: [
      {
        emoji: "😋",
        text: "Decir que está delicioso y terminártelo",
        effect: { love: 20, tension: -15, chaos: 5 },
        fallbackResponse: "El amor es ciego. Y aparentemente, también sin papilas gustativas."
      },
      {
        emoji: "🤢",
        text: "Ser honesto sobre el sabor",
        effect: { love: -15, tension: 30, chaos: 20 },
        fallbackResponse: "La verdad te hará libre. Y también te dejará sin cena."
      },
      {
        emoji: "🍽️",
        text: "Comer en silencio y no comentar",
        effect: { love: 5, tension: 10, chaos: 10 },
        fallbackResponse: "El silencio diplomático. Tu cara dice más que mil palabras."
      },
      {
        emoji: "🔬",
        text: "Sugerir 'mejoras' técnicas para la próxima vez",
        effect: { love: -25, tension: 40, chaos: 35 },
        fallbackResponse: "Masterchef ha destruido la cena. Y posiblemente algo más."
      }
    ]
  },
  {
    id: 9,
    situation: "Tu pareja quiere conocer a tus padres",
    options: [
      {
        emoji: "👨‍👩‍👧",
        text: "Organizar una cena familiar",
        effect: { love: 20, tension: 25, chaos: 15 },
        fallbackResponse: "El paso importante. Tu madre ya tiene preguntas incómodas preparadas."
      },
      {
        emoji: "📱",
        text: "Sugerir una videollamada primero",
        effect: { love: 10, tension: 10, chaos: 5 },
        fallbackResponse: "Baby steps. La conexión de internet puede ser tu aliada."
      },
      {
        emoji: "⏰",
        text: "Decir 'mejor más adelante'",
        effect: { love: -15, tension: 35, chaos: 20 },
        fallbackResponse: "Has pospuesto lo inevitable. Tu pareja toma notas mentales."
      },
      {
        emoji: "🏝️",
        text: "Proponer que todos nos conozcamos en un viaje",
        effect: { love: 5, tension: 15, chaos: 40 },
        fallbackResponse: "Un resort tropical con tus suegros. ¿Qué podría salir mal?"
      }
    ]
  },
  {
    id: 10,
    situation: "Tu pareja dejó el baño hecho un desastre. Otra vez.",
    options: [
      {
        emoji: "🧹",
        text: "Limpiarlo sin decir nada",
        effect: { love: 5, tension: 15, chaos: 0 },
        fallbackResponse: "Has elegido la paz. El resentimiento crece en silencio."
      },
      {
        emoji: "📝",
        text: "Dejar una nota pasivo-agresiva",
        effect: { love: -10, tension: 25, chaos: 20 },
        fallbackResponse: "'El jabón tiene una ubicación. Con cariño.' La guerra fría ha comenzado."
      },
      {
        emoji: "🗣️",
        text: "Tener una conversación adulta",
        effect: { love: 10, tension: 5, chaos: 5 },
        fallbackResponse: "Comunicación madura. Qué concepto tan revolucionario."
      },
      {
        emoji: "📸",
        text: "Documentar fotográficamente para futura evidencia",
        effect: { love: -20, tension: 35, chaos: 35 },
        fallbackResponse: "Has creado un archivo forense del baño. Esto irá a juicio."
      }
    ]
  },
  {
    id: 11,
    situation: "Tu pareja dice que deberían hacer más cosas juntos",
    options: [
      {
        emoji: "🎨",
        text: "Proponer clases de pintura",
        effect: { love: 15, tension: 5, chaos: 10 },
        fallbackResponse: "Arte en pareja. Pronto descubrirán quién es el 'artista' de verdad."
      },
      {
        emoji: "🎮",
        text: "Sugerir videojuegos cooperativos",
        effect: { love: 10, tension: 15, chaos: 15 },
        fallbackResponse: "Overcooked ha terminado con relaciones más fuertes que la tuya."
      },
      {
        emoji: "🏋️",
        text: "Apuntarse al gym juntos",
        effect: { love: 10, tension: 10, chaos: 5 },
        fallbackResponse: "Sudar juntos. Competir juntos. Discutir sobre la forma correcta de hacer sentadillas... juntos."
      },
      {
        emoji: "📊",
        text: "Crear un calendario compartido de actividades",
        effect: { love: -5, tension: 20, chaos: 30 },
        fallbackResponse: "Has convertido el ocio en gestión de proyectos. Hay un Gantt chart para los fines de semana."
      }
    ]
  },
  {
    id: 12,
    situation: "Tu pareja está hablando mal de su jefe. Llevas 40 minutos escuchando.",
    options: [
      {
        emoji: "👂",
        text: "Seguir escuchando activamente",
        effect: { love: 15, tension: -5, chaos: 0 },
        fallbackResponse: "Eres un héroe del apoyo emocional. Minuto 47 y contando."
      },
      {
        emoji: "💡",
        text: "Ofrecer soluciones",
        effect: { love: -10, tension: 20, chaos: 15 },
        fallbackResponse: "No quería soluciones. Quería que odiaras a Carlos de contabilidad también."
      },
      {
        emoji: "😴",
        text: "Fingir que no estás bostezando",
        effect: { love: -5, tension: 10, chaos: 10 },
        fallbackResponse: "Tu cara te delata. El interés fingido tiene límites."
      },
      {
        emoji: "📱",
        text: "Grabar para que escuche cómo suena",
        effect: { love: -25, tension: 40, chaos: 45 },
        fallbackResponse: "Documentación audiovisual del desahogo. Tu pareja no está impresionada."
      }
    ]
  },
  {
    id: 13,
    situation: "Tienen que elegir dónde ir de vacaciones",
    options: [
      {
        emoji: "🏖️",
        text: "Playa y relax total",
        effect: { love: 15, tension: -10, chaos: 0 },
        fallbackResponse: "Sol, mar y no hacer absolutamente nada. El plan perfecto existe."
      },
      {
        emoji: "🏔️",
        text: "Aventura en la montaña",
        effect: { love: 10, tension: 10, chaos: 10 },
        fallbackResponse: "Senderismo en pareja. Uno de los dos irá más lento. Adivina quién."
      },
      {
        emoji: "🏛️",
        text: "Tour cultural intensivo",
        effect: { love: 5, tension: 20, chaos: 15 },
        fallbackResponse: "12 museos en 5 días. Las piernas duelen pero el alma está enriquecida."
      },
      {
        emoji: "🎰",
        text: "Las Vegas, bebé",
        effect: { love: 5, tension: 25, chaos: 50 },
        fallbackResponse: "Lo que pasa en Vegas... probablemente generará terapia de pareja."
      }
    ]
  },
  {
    id: 14,
    situation: "Tu ex le dio like a tu foto. Tu pareja lo vio.",
    options: [
      {
        emoji: "🤷",
        text: "Actuar como si no fuera nada",
        effect: { love: -5, tension: 25, chaos: 15 },
        fallbackResponse: "La indiferencia forzada. No convence a nadie."
      },
      {
        emoji: "🚫",
        text: "Bloquear al ex inmediatamente",
        effect: { love: 15, tension: 10, chaos: 10 },
        fallbackResponse: "Acción decisiva. Quizás un poco dramática, pero efectiva."
      },
      {
        emoji: "🗣️",
        text: "Explicar que no significa nada",
        effect: { love: 5, tension: 15, chaos: 10 },
        fallbackResponse: "Una conversación incómoda pero necesaria. Adulting at its finest."
      },
      {
        emoji: "👀",
        text: "Investigar las redes de tu pareja también",
        effect: { love: -20, tension: 40, chaos: 40 },
        fallbackResponse: "Contraespionaje digital. Esta noche será larga."
      }
    ]
  },
  {
    id: 15,
    situation: "Tu pareja quiere redecorar el apartamento",
    options: [
      {
        emoji: "🎨",
        text: "Participar activamente en las decisiones",
        effect: { love: 15, tension: 10, chaos: 5 },
        fallbackResponse: "Decoración en equipo. Solo han discutido 3 veces sobre colores."
      },
      {
        emoji: "💳",
        text: "Decir 'lo que tú quieras' y pagar",
        effect: { love: 5, tension: 5, chaos: 0 },
        fallbackResponse: "Has elegido paz financiada. Tu cuenta bancaria llora, pero hay armonía."
      },
      {
        emoji: "🛋️",
        text: "Defender el sofá viejo hasta la muerte",
        effect: { love: -10, tension: 30, chaos: 20 },
        fallbackResponse: "Ese sofá tiene historia. También tiene 15 años y huele raro."
      },
      {
        emoji: "📐",
        text: "Crear un modelo 3D del apartamento para optimizar",
        effect: { love: -5, tension: 15, chaos: 35 },
        fallbackResponse: "Has introducido AutoCAD en la relación. Nadie pidió esto."
      }
    ]
  }
]

export function getRandomEvent(excludeIds: number[] = []): GameEvent {
  const availableEvents = events.filter(e => !excludeIds.includes(e.id))
  if (availableEvents.length === 0) {
    return events[Math.floor(Math.random() * events.length)]
  }
  return availableEvents[Math.floor(Math.random() * availableEvents.length)]
}
