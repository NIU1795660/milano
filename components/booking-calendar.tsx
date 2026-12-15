'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export const CLOSED_HOLIDAYS = ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-06']

export const MAX_DAYS_AHEAD = 60

const WEEKDAY_HEADERS = [
  { short: 'L', long: 'Lunes' },
  { short: 'M', long: 'Martes' },
  { short: 'X', long: 'Miércoles' },
  { short: 'J', long: 'Jueves' },
  { short: 'V', long: 'Viernes' },
  { short: 'S', long: 'Sábado' },
  { short: 'D', long: 'Domingo' },
]

export function toIsoDate(date: Date) {
  const y = date.getFullYear()
  const m = (date.getMonth() + 1).toString().padStart(2, '0')
  const d = date.getDate().toString().padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromIsoDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function startOfToday() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today
}

export function getDateRange() {
  const min = startOfToday()
  const max = new Date(min)
  max.setDate(min.getDate() + MAX_DAYS_AHEAD)
  return { min, max }
}

export function isClosedDate(date: Date) {
  const weekday = date.getDay()
  return weekday === 0 || weekday === 1 || weekday === 2 || CLOSED_HOLIDAYS.includes(toIsoDate(date))
}

export function isSelectableDate(date: Date) {
  const { min, max } = getDateRange()
  return date >= min && date <= max && !isClosedDate(date)
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

type BookingCalendarProps = {
  value: string
  onChange: (iso: string) => void
}

export function BookingCalendar({ value, onChange }: BookingCalendarProps) {
  const { min, max } = getDateRange()
  const [view, setView] = useState({ year: min.getFullYear(), month: min.getMonth() })

  const viewIndex = view.year * 12 + view.month
  const minIndex = min.getFullYear() * 12 + min.getMonth()
  const maxIndex = max.getFullYear() * 12 + max.getMonth()
  const canGoPrev = viewIndex > minIndex
  const canGoNext = viewIndex < maxIndex

  function shiftMonth(delta: number) {
    const next = viewIndex + delta
    setView({ year: Math.floor(next / 12), month: next % 12 })
  }

  const firstOfMonth = new Date(view.year, view.month, 1)
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const leadingBlanks = (firstOfMonth.getDay() + 6) % 7
  const todayIso = toIsoDate(min)
  const monthLabel = capitalize(
    firstOfMonth.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }),
  )

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          disabled={!canGoPrev}
          aria-label="Mes anterior"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors outline-none hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-border"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p className="font-serif text-2xl font-medium" aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          disabled={!canGoNext}
          aria-label="Mes siguiente"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors outline-none hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-border"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid w-full grid-cols-7 gap-1 sm:gap-2" role="grid" aria-label={monthLabel}>
        {WEEKDAY_HEADERS.map((day) => (
          <abbr
            key={day.short}
            title={day.long}
            className="py-1 text-center text-sm font-medium text-muted-foreground no-underline"
          >
            {day.short}
          </abbr>
        ))}

        {Array.from({ length: leadingBlanks }, (_, i) => (
          <span key={`blank-${i}`} aria-hidden="true" />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const date = new Date(view.year, view.month, i + 1)
          const iso = toIsoDate(date)
          const outOfRange = date < min || date > max
          const closed = isClosedDate(date)
          const disabled = outOfRange || closed
          const selected = value === iso
          const longLabel = date.toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${longLabel}${closed ? ', cerrado' : outOfRange ? ', no disponible' : ''}`}
              onClick={() => onChange(iso)}
              className={cn(
                'flex aspect-square min-w-0 items-center justify-center rounded-full text-base tabular-nums transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                selected
                  ? 'bg-foreground font-medium text-background'
                  : 'hover:bg-secondary',
                iso === todayIso && !selected && 'ring-1 ring-primary',
                disabled && 'cursor-not-allowed text-muted-foreground/40 hover:bg-transparent',
                closed && !outOfRange && 'line-through',
              )}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="text-muted-foreground/50 line-through" aria-hidden="true">
          15
        </span>
        Lunes, martes, domingos y festivos cerrado
      </p>
    </div>
  )
}
