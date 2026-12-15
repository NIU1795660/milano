import { services } from '@/lib/salon'

export function Services() {
  return (
    <section id="servicios" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-primary">Servicios</p>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
              Cuidado capilar para cada persona
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
            Cada servicio empieza escuchándote. Diagnosticamos las necesidades de tu cabello y
            recomendamos el cuidado y los productos más adecuados para ti.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id}
              className="flex flex-col gap-4 rounded-3xl bg-card p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="w-fit rounded-full bg-muted px-3 py-1 text-sm md:text-xs text-muted-foreground">
                {service.audience}
              </span>
              <h3 className="font-serif text-2xl leading-tight font-medium text-balance">
                {service.title}
              </h3>
              <p className="text-base md:text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 rounded-3xl bg-foreground p-7 text-background">
            <p className="font-serif text-2xl leading-tight italic text-balance">
              {'¿No sabes qué necesita tu cabello? Empezamos con un diagnóstico personalizado.'}
            </p>
            <a
              href="#cita"
              className="inline-flex min-h-13 w-fit items-center rounded-full bg-background px-6 py-3.5 text-base md:text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Reserva tu diagnóstico
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
