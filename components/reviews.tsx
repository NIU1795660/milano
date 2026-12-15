import { Star } from 'lucide-react'
import { salon } from '@/lib/salon'

const reviews = [
  {
    author: 'Clienta de Milano',
    text: 'El diagnóstico personalizado de Patri marca la diferencia. Te escucha, te explica qué necesita tu cabello y sales con mucha confianza en el resultado.',
  },
  {
    author: 'Clienta de Milano',
    text: 'Me encanta que trabajen con productos naturales. El trato es cercano y profesional, y siempre siento que cuidan mi cabello de verdad.',
  },
  {
    author: 'Clienta de Milano',
    text: 'Por fin encontré una peluquería en la que puedo confiar. Me asesoran sin prisas y el color queda precioso y muy natural.',
  },
]

const highlights = ['5,0 ★ en Google', '282 reseñas de clientas']

function Stars({ label }: { label: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-accent text-accent" aria-hidden="true" />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section id="opiniones" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-primary">Opiniones</p>
          <div className="flex items-end gap-3">
            <span className="font-serif text-8xl leading-none font-medium">{salon.rating}</span>
            <div className="flex flex-col gap-1 pb-2">
              <Stars label={`${salon.rating} de 5 estrellas`} />
              <span className="text-base md:text-sm text-muted-foreground">
                {salon.reviewCount} reseñas en Google
              </span>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {highlights.map((h) => (
              <li key={h} className="font-serif text-2xl italic text-pretty">
                {`“${h}”`}
              </li>
            ))}
          </ul>
        </div>

        <ul className="flex flex-col gap-4 md:col-span-7">
          {reviews.map((review, index) => (
            <li key={`${review.author}-${index}`}>
              <figure className="flex flex-col gap-5 rounded-3xl bg-card p-7 md:p-9">
                <Stars label="5 de 5 estrellas" />
                <blockquote className="text-lg leading-relaxed text-pretty">
                  {`“${review.text}”`}
                </blockquote>
                <figcaption className="flex items-center gap-3 text-base md:text-sm">
                  <span
                    className="flex size-10 items-center justify-center rounded-full bg-muted font-serif text-lg"
                    aria-hidden="true"
                  >
                    {review.author.charAt(0)}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium">{review.author}</span>
                    <span className="text-muted-foreground">Experiencia de clienta</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
