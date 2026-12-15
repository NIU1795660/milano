'use client'

import { useState, useSyncExternalStore } from 'react'
import { Check, MessageCircle, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatMinutes, salon, scheduleByWeekday, services, toMinutes, WHATSAPP_PHONE } from '@/lib/salon'
import { BookingCalendar, fromIsoDate, isSelectableDate, toIsoDate } from '@/components/booking-calendar'

const SLOT_MINUTES = 30
const LAST_SLOT_BEFORE_CLOSE = 60

const subscribe = () => () => {}
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

function describeDay(iso: string) {
  const date = fromIsoDate(iso)
  return {
    iso,
    date,
    weekday: date.getDay(),
    longLabel: date.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  }
}

function buildSlots(date: Date) {
  const { open, close } = scheduleByWeekday[date.getDay()]
  if (!open || !close) return []
  const start = toMinutes(open)
  const end = toMinutes(close) - LAST_SLOT_BEFORE_CLOSE
  const now = new Date()
  const isToday = toIsoDate(date) === toIsoDate(now)
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + SLOT_MINUTES : 0
  const slots: string[] = []
  for (let t = start; t <= end; t += SLOT_MINUTES) {
    if (t >= earliest) slots.push(formatMinutes(t))
  }
  return slots
}

type Errors = Partial<Record<'service' | 'date' | 'time' | 'name', string>>

export function Booking() {
  const isClient = useIsClient()

  const [serviceId, setServiceId] = useState('')
  const [dateIso, setDateIso] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const selectedDay = dateIso ? describeDay(dateIso) : undefined
  const slots = selectedDay ? buildSlots(selectedDay.date) : []
  const selectedService = services.find((s) => s.id === serviceId)
  const whatsappMessage = selectedService && selectedDay
    ? `Hola, soy ${name.trim()}. Quiero solicitar una cita en Milano Perruqueria: ${selectedService.title}, el ${selectedDay.longLabel} a las ${time} h.`
    : ''
  const whatsappHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage)}`

  function validate(): Errors {
    const next: Errors = {}
    if (!selectedService) next.service = 'Elige un servicio.'
    if (!selectedDay || !isSelectableDate(selectedDay.date)) next.date = 'Elige un día en que el salón esté abierto.'
    if (!time || !slots.includes(time)) next.time = 'Elige una hora disponible.'
    const trimmedName = name.trim()
    if (trimmedName.length < 2 || trimmedName.length > 80) next.name = 'Escribe tu nombre.'
    return next
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
    const section = e.currentTarget.closest('section')
    setSubmitted(true)
    setTimeout(() => {
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }
  }

  function reset() {
    setServiceId('')
    setDateIso('')
    setTime('')
    setName('')
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section id="cita" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-4">
          <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-primary">Cita Previa</p>
          <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Reserva tu momento
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            Elige servicio, día y hora. Al finalizar podrás llamarnos o enviarnos tu solicitud por
            WhatsApp para que el equipo confirme la disponibilidad.
          </p>
          <a
            href={salon.phoneHref}
            className="inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-base md:text-sm font-medium"
          >
            <Phone className="size-4" aria-hidden="true" />
            {salon.phoneDisplay}
          </a>
        </div>

        <div className="md:col-span-8">
          {submitted && selectedService && selectedDay ? (
            <div
              role="status"
              className="flex flex-col gap-8 rounded-3xl bg-card p-7 animate-in fade-in zoom-in-95 duration-500 md:p-10"
            >
              <div className="flex flex-col gap-4">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-3xl font-medium text-balance">
                  {`¡Gracias, ${name.trim().split(' ')[0]}! Esta es tu solicitud de cita.`}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  Elige cómo quieres hacérnosla llegar. La cita quedará pendiente de confirmación por el salón.
                </p>
              </div>

              <dl className="grid gap-4 rounded-2xl bg-secondary p-6 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <dt className="text-sm md:text-xs uppercase tracking-[0.15em] text-muted-foreground">Servicio</dt>
                  <dd className="font-medium leading-snug">{selectedService.title}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm md:text-xs uppercase tracking-[0.15em] text-muted-foreground">Día</dt>
                  <dd className="font-medium capitalize">{selectedDay.longLabel}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm md:text-xs uppercase tracking-[0.15em] text-muted-foreground">Hora</dt>
                  <dd className="font-medium">{time} h</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm md:text-xs uppercase tracking-[0.15em] text-muted-foreground">Nombre</dt>
                  <dd className="font-medium">{name.trim()}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={salon.phoneHref}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium sm:text-sm text-primary-foreground transition-colors hover:bg-foreground"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Confirmar llamando al {salon.phoneDisplay}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-primary px-7 py-3.5 text-base font-medium text-primary transition-colors hover:bg-secondary sm:text-sm"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Enviar solicitud por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-13 items-center justify-center rounded-full border border-foreground/20 px-7 py-3.5 text-base font-medium sm:text-sm transition-colors hover:border-foreground"
                >
                  Nueva solicitud
                </button>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-8 rounded-3xl bg-card p-6 md:p-10"
            >
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 font-serif text-2xl font-medium">1. Servicio</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {services.map((service) => (
                    <label
                      key={service.id}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-base leading-snug sm:text-sm transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50',
                        serviceId === service.id
                          ? 'border-primary bg-secondary'
                          : 'border-border hover:border-foreground/40',
                      )}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={service.id}
                        checked={serviceId === service.id}
                        onChange={() => setServiceId(service.id)}
                        className="mt-1 size-4 shrink-0 accent-primary"
                      />
                      {service.title}
                    </label>
                  ))}
                </div>
                {errors.service && <p className="text-base md:text-sm text-destructive">{errors.service}</p>}
              </fieldset>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 font-serif text-2xl font-medium">2. Día</legend>
                {isClient ? (
                  <BookingCalendar
                    value={dateIso}
                    onChange={(iso) => {
                      setDateIso(iso)
                      setTime('')
                    }}
                  />
                ) : (
                  <p className="text-base text-muted-foreground">Cargando calendario…</p>
                )}
                {errors.date && <p className="text-base md:text-sm text-destructive">{errors.date}</p>}
              </fieldset>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-1 font-serif text-2xl font-medium">3. Hora</legend>
                {selectedDay ? (
                  <>
                    <p className="mb-2 text-base text-muted-foreground">
                      Horario del {scheduleByWeekday[selectedDay.weekday].label.toLowerCase()}:{' '}
                      {scheduleByWeekday[selectedDay.weekday].open} –{' '}
                      {scheduleByWeekday[selectedDay.weekday].close}
                    </p>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={time === slot}
                          onClick={() => setTime(slot)}
                          className={cn(
                            'rounded-full border py-3.5 text-base tabular-nums sm:text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                            time === slot
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border hover:border-foreground/40',
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-base text-muted-foreground">Primero elige un día.</p>
                )}
                {errors.time && <p className="text-base md:text-sm text-destructive">{errors.time}</p>}
              </fieldset>

              <fieldset className="flex flex-col gap-4">
                <legend className="mb-3 font-serif text-2xl font-medium">4. Tu nombre</legend>
                <div className="flex max-w-md flex-col gap-2">
                  <label htmlFor="booking-name" className="text-base font-medium">
                    Nombre
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                    className="h-13 w-full rounded-xl border border-input bg-background px-4 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive"
                  />
                  {errors.name && (
                    <p id="booking-name-error" className="text-base md:text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
              </fieldset>

              <button
                type="submit"
                className="inline-flex min-h-13 items-center justify-center rounded-full bg-foreground px-8 py-3.5 text-base font-medium sm:text-sm text-background transition-colors hover:bg-primary sm:w-fit"
              >
                Solicitar cita
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
