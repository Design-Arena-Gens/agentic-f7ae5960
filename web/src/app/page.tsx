const contentPillars = [
  {
    title: "Marketing con Propósito",
    focus:
      "Traduce tu misión en mensajes poderosos que conecten con mujeres que se sienten invisibles.",
    formats: ["Carruseles educativos", "Reels de antes/después", "Lives con invitadas"],
    prompt: "¿Cómo se ve el marketing cuando lideras desde el corazón y no desde el miedo?",
  },
  {
    title: "Reencuentro con la Esencia",
    focus:
      "Historias, rituales y prácticas que ayuden a tu audiencia a recordar quiénes son sin los filtros del deber ser.",
    formats: ["Storytime en primera persona", "Reels POV", "Guías descargables"],
    prompt: "Comparte un momento en el que dejaste de complacer y elegiste tu verdad.",
  },
  {
    title: "Negocios que Iluminan",
    focus:
      "Estrategias concretas de marketing digital aplicadas a marcas lideradas por mujeres con propósito.",
    formats: [
      "Mini tutoriales de herramientas",
      "Checklists descargables",
      "Comparativas antes/después",
    ],
    prompt: "Muestra un proceso paso a paso donde el marketing se siente auténtico y rentable.",
  },
  {
    title: "Círculo de Mujeres Visibles",
    focus: "Testimonios, colaboraciones y conversaciones con mujeres que eligen ser vistas.",
    formats: ["Lives en dúo", "Clips de entrevistas", "Reels de comunidad"],
    prompt: "Invita a tu comunidad a compartir el momento en el que decidieron ocuparse de sí mismas.",
  },
];

const weeklyRhythm = [
  {
    day: "Lunes",
    theme: "Activación",
    idea: "Reel corto con hook potente + CTA a comentar su mayor bloqueo al mostrarse.",
    ingredient: "Hook audaz, afirmación que desarme la culpa.",
  },
  {
    day: "Martes",
    theme: "Estrategia",
    idea: "Carrusel: Framework de marketing con propósito en 3 pasos.",
    ingredient: "Tip accionable + plantilla descargable en historias.",
  },
  {
    day: "Miércoles",
    theme: "Esencia",
    idea: "Storyseries: detrás de cámaras de tu ritual creativo y emocional.",
    ingredient: "Sticker de encuesta + pregunta íntima.",
  },
  {
    day: "Jueves",
    theme: "Comunidad",
    idea: "Live de 15 minutos con otra creadora hablando de autovalía y ventas.",
    ingredient: "Reel resumen con highlights del live.",
  },
  {
    day: "Viernes",
    theme: "Celebración",
    idea: "Testimonio o historia de clienta + CTA a DM con palabra clave.",
    ingredient: "Overlay de texto con frase poderosa.",
  },
  {
    day: "Sábado",
    theme: "Profundidad",
    idea: "Reel estilo podcast: reflexión sobre sanar la relación con la visibilidad.",
    ingredient: "Subtítulos dinámicos + B-roll con elementos naturales.",
  },
  {
    day: "Domingo",
    theme: "Integración",
    idea: "Newsletter visual (carrusel) con recap + intención para la semana.",
    ingredient: "CTA a guardar y compartir con una amiga.",
  },
];

const viralHooks = [
  "De niña me dijeron que ser vista era peligroso. Esto es lo que descubrí creando mi marca...",
  "El marketing tradicional te dice que te escondas detrás de un logo, yo prefiero que tu voz sea la marca.",
  "Nadie habla de lo que se siente vender cuando aún no te crees suficiente. Hablemos claro.",
  "Si te cuesta mostrar tu cara en redes, este ritual de 4 minutos antes de grabar te va a cambiar el juego.",
  "Las mujeres que más venden en Instagram no son las más ruidosas, son las más íntegras. Te cuento por qué.",
];

const storySequence = [
  {
    step: "Story 1: Confesión",
    details:
      "Foto selfie sin filtro + texto manuscrito digital: “Hoy casi no grabo. Te cuento por qué…”",
  },
  {
    step: "Story 2: Vulnerabilidad",
    details: "Clip hablando a cámara sobre un bloqueo real (miedo a no ser suficiente, a ser juzgada).",
  },
  {
    step: "Story 3: Reencuadre",
    details:
      "Lista de 3 pensamientos ancla que te devuelven a tu esencia (añade música suave y sticker de corazón).",
  },
  {
    step: "Story 4: Acción",
    details:
      "CTA con sticker de pregunta: “¿Qué te impide mostrarte hoy? Te leo en DMs” + enlace a recurso gratuito.",
  },
];

const highlightIdeas = [
  {
    name: "Manifiesto",
    descriptor: "Reels y posts donde marcas la diferencia: tu historia, misión, valores.",
  },
  {
    name: "Testimonios",
    descriptor: "Screenshots y clips en los que tus clientas reflejan su transformación.",
  },
  {
    name: "Recursos",
    descriptor: "Guías gratuitas, clases express y plantillas descargables.",
  },
  {
    name: "Vive",
    descriptor: "Días en tu vida, rituales, behind the scenes que acercan tu humanidad.",
  },
];

const bioCopy = [
  "✨ Renacer marketing desde lo femenino consciente",
  "👁️‍🗨️ Mentora para mujeres que quieren ser vistas sin sentirse impostoras",
  "🎙️ Reels + círculos íntimos para vender con alma y estrategia",
  "👇 Descarga la guía gratuita “Visible y Magnética”",
];

const offers = [
  {
    name: "Guía gratuita: Visible y Magnética",
    promise:
      "Una hoja de ruta de 7 días para pasar del bloqueo a crear contenido auténtico que vende.",
    cta: "Link en bio → Automatiza entrega con Manychat o Flodesk.",
  },
  {
    name: "Mentoría 1:1 Renace",
    promise:
      "Programa de 6 semanas para diseñar tu estrategia de marketing con propósito y sanar tu relación con la visibilidad.",
    cta: "Aplicación vía formulario Typeform + llamada de 20 minutos.",
  },
  {
    name: "Círculo mensual Mujeres Magnéticas",
    promise:
      "Sesión grupal cada luna nueva para trabajar creencias, storytelling y plan de contenido.",
    cta: "Suscripción vía Stripe + comunidad privada en WhatsApp.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-pink-100 pb-24 text-neutral-800">
      <div className="mx-auto max-w-6xl px-6 pt-16 md:px-10">
        <header className="space-y-6 rounded-3xl bg-white/80 p-10 shadow-2xl shadow-rose-200/40 backdrop-blur">
          <div className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-1 text-sm font-medium text-rose-600">
            @visibleysagrada — playbook estratégico
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-rose-950 md:text-5xl">
            Marketing digital con propósito para mujeres que deciden volver a su esencia y ser vistas sin pedir permiso.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-neutral-700">
            Este perfil de Instagram nace para acompañar a mujeres que sienten que la industria les exige convertirse en
            alguien más para vender. Aquí mezclamos estrategia, sanación y storytelling para crear visibilidad que
            sostenga sus negocios y su identidad.
          </p>
          <div className="flex flex-col gap-4 text-sm font-medium text-neutral-600 md:flex-row md:items-center">
            <div className="flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              Meta: construir una comunidad de 10K mujeres magnéticas en 6 meses.
            </div>
            <div className="flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-white">
              <span className="text-xs uppercase tracking-widest">Tone of voice</span>
              <span>Honesto · Íntimo · Visionario</span>
            </div>
          </div>
        </header>

        <main className="mt-16 space-y-16">
          <section className="grid gap-6 md:grid-cols-2">
            {contentPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-rose-100 bg-white/80 p-8 shadow-xl shadow-rose-200/40 backdrop-blur transition hover:-translate-y-1 hover:shadow-rose-300/60"
              >
                <h2 className="text-xl font-semibold text-rose-900">{pillar.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-700">{pillar.focus}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  {pillar.formats.map((format) => (
                    <span
                      key={format}
                      className="rounded-full border border-rose-200/70 bg-rose-50 px-3 py-1 text-rose-600"
                    >
                      {format}
                    </span>
                  ))}
                </div>
                <p className="mt-6 rounded-2xl bg-gradient-to-r from-rose-500/10 to-rose-400/10 p-4 text-sm font-medium text-rose-800">
                  Hook sugerido: {pillar.prompt}
                </p>
              </div>
            ))}
          </section>

          <section className="space-y-6 rounded-3xl bg-white/80 p-10 shadow-2xl shadow-rose-200/40 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-rose-500 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-white">
                Ritmo semanal
              </span>
              <p className="text-sm text-neutral-500">
                Calendario flexible de publicación: mezcla balanceada entre profundidad emocional y estrategia.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {weeklyRhythm.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-col justify-between rounded-2xl border border-rose-100 bg-gradient-to-b from-white to-rose-50 p-6"
                >
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-rose-500">
                      {item.day} · {item.theme}
                    </h3>
                    <p className="mt-3 text-base font-medium text-neutral-800">{item.idea}</p>
                  </div>
                  <p className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-neutral-600">
                    Ingrediente clave: {item.ingredient}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl bg-neutral-900 p-10 text-neutral-100 shadow-2xl shadow-neutral-900/30">
              <h2 className="text-2xl font-semibold text-white">Hooks virales para Reels</h2>
              <p className="mt-3 text-neutral-300">
                Usa el formato “Confesión → Revelación → Método” y añade subtítulos de alto contraste con emojis clave.
              </p>
              <ul className="mt-6 space-y-4 text-lg leading-relaxed">
                {viralHooks.map((hook) => (
                  <li key={hook} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                    <span>{hook}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl border border-rose-100 bg-white/80 p-8 shadow-xl shadow-rose-200/40">
                <h3 className="text-lg font-semibold text-rose-900">Secuencia de stories magnéticas</h3>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-neutral-700">
                  {storySequence.map((story) => (
                    <div key={story.step} className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4">
                      <p className="font-semibold text-rose-700">{story.step}</p>
                      <p className="mt-1 text-neutral-700">{story.details}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-rose-100 bg-white/80 p-8 shadow-xl shadow-rose-200/40">
                <h3 className="text-lg font-semibold text-rose-900">Highlights curados</h3>
                <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                  {highlightIdeas.map((highlight) => (
                    <li key={highlight.name} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-3 w-3 flex-shrink-0 rounded-full bg-rose-400" />
                      <div>
                        <p className="font-semibold text-rose-700">{highlight.name}</p>
                        <p>{highlight.descriptor}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white/85 p-10 shadow-2xl shadow-rose-200/40">
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
              <h2 className="text-2xl font-semibold text-rose-900">Bio propuesta + CTA</h2>
              <span className="rounded-full bg-rose-100 px-4 py-1 text-sm text-rose-600">
                Paleta sugerida: rose #fda4af · blush · neutro arena
              </span>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-3 rounded-2xl border border-dashed border-rose-200 bg-rose-50/80 p-6 text-sm font-medium text-rose-800">
                {bioCopy.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-neutral-700">
                <p>
                  Foto de perfil: retrato cálido con mirada directa, fondo neutro rosa o beige. Usa tipografía serif
                  elegante (Playfair, Cormorant) en portadas de destacadas + sans minimalista para contraste.
                </p>
                <p>
                  CTA principal: <span className="font-semibold">Guía gratuita → Comunidad → Mentoría</span>. Configura
                  Linktree o Beacons con 3 botones máximo para evitar fricción.
                </p>
              </div>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            {offers.map((offer) => (
              <div
                key={offer.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-rose-100 bg-white/80 p-8 shadow-xl shadow-rose-200/40"
              >
                <div>
                  <h3 className="text-lg font-semibold text-rose-900">{offer.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">{offer.promise}</p>
                </div>
                <p className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                  {offer.cta}
                </p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
