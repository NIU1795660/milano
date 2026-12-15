import Image from 'next/image'
import { MapPin, Phone, Star } from 'lucide-react'
import { salon } from '@/lib/salon'

export function Hero() {
  return (
    <section id="inicio" className="px-5 pt-24 pb-16 md:px-8 md:pt-32 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col items-start gap-7 md:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm md:text-xs font-medium tracking-wide animate-in fade-in slide-in-from-bottom-2 duration-700">
            <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" />
            {salon.rating} ★ en Google · {salon.reviewCount} reseñas
          </p>

          <p className="-mb-4 text-sm font-medium uppercase tracking-[0.12em] text-primary">
            {salon.tagline}
          </p>

          <h1 className="font-serif text-5xl leading-[1.02] font-medium tracking-tight text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 sm:text-6xl lg:text-7xl">
            Belleza natural, <em className="text-primary">a tu manera.</em>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground animate-in fade-in slide-in-from-bottom-4 delay-150 duration-700 fill-mode-both md:text-lg">
            Un salón unisex donde cada cabello recibe la atención que merece. Empezamos con un
            diagnóstico personalizado y te asesoramos con productos orgánicos y cuidado experto.
          </p>

          <div className="flex w-full flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 delay-300 duration-700 fill-mode-both sm:w-auto sm:flex-row">
            <a
              href="#cita"
              className="inline-flex min-h-13 items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-medium sm:text-sm text-primary-foreground transition-colors hover:bg-foreground"
            >
              Reserva tu cita
            </a>
            <a
              href={salon.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-base font-medium sm:text-sm transition-colors hover:border-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              Llamar al {salon.phoneDisplay}
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm md:text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <li>Salón unisex</li>
            <li aria-hidden="true">·</li>
            <li>Diagnóstico capilar</li>
            <li aria-hidden="true">·</li>
            <li>Productos orgánicos</li>
          </ul>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-full rounded-b-3xl bg-muted animate-in fade-in zoom-in-95 duration-1000">
            <Image
              src="/images/hero-salon.png"
              alt="Interior luminoso y natural de Milano Perruqueria"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-center font-serif text-lg italic text-muted-foreground">
            <a href={salon.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
              <MapPin className="size-4" aria-hidden="true" />
              {salon.address} · Badalona
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
