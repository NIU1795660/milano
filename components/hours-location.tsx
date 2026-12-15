import { MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { salon, scheduleByWeekday, weekOrder } from '@/lib/salon'

export function HoursLocation() {
  return (
    <section id="horario" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-6">
          <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-primary">Horario</p>
          <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Cuándo encontrarnos
          </h2>
          <table className="w-full text-left">
            <caption className="sr-only">Horario semanal del salón</caption>
            <tbody className="divide-y divide-border border-y border-border">
              {weekOrder.map((day) => {
                const s = scheduleByWeekday[day]
                return (
                  <tr key={day}>
                    <th scope="row" className="py-4 pr-4 font-serif text-xl font-medium">
                      {s.label}
                    </th>
                    <td
                      className={`py-4 text-right text-base tabular-nums ${s.open ? '' : 'text-muted-foreground'}`}
                    >
                      {s.open ? `${s.open} – ${s.close}` : 'Cerrado'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-6">
          <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-primary">Ubicación y comunidad</p>
          <address className="flex flex-col gap-1 not-italic">
            <span className="font-serif text-4xl font-medium tracking-tight text-balance break-words md:text-5xl">
              {salon.address}
            </span>
            <span className="text-lg text-muted-foreground">{salon.city}</span>
          </address>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={salon.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-base font-medium sm:text-sm text-background transition-colors hover:bg-primary"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Cómo llegar en Google Maps
            </a>
            <a
              href={salon.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-base font-medium sm:text-sm transition-colors hover:border-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              {salon.phoneDisplay}
            </a>
          </div>

          <a
            href={salon.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center gap-4 rounded-3xl bg-card p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <InstagramIcon className="size-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-medium break-all">{salon.instagramHandle}</span>
              <span className="text-base text-muted-foreground sm:text-sm">
                Inspírate con nuestros últimos trabajos en Instagram
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
