'use client'

import { useState } from 'react'
import { CalendarHeart, Menu, X } from 'lucide-react'
import { salon } from '@/lib/salon'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#salon', label: 'El Salón' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#cita', label: 'Cita Previa' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <nav
          aria-label="Principal"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8"
        >
          <a href="#inicio" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="font-serif text-2xl font-medium tracking-tight md:text-3xl">Milano</span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Perruqueria
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-base md:text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#cita"
              className="hidden h-11 items-center rounded-full bg-foreground px-6 text-base md:text-sm font-medium text-background transition-colors hover:bg-primary md:inline-flex"
            >
              Reservar cita
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
            <ul className="flex flex-col px-5 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-2xl"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={salon.phoneHref}
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full py-3.5 border border-foreground/20 text-base md:text-sm font-medium"
        >
          937 04 22 07
        </a>
        <a
          href="#cita"
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full py-3.5 bg-primary text-base md:text-sm font-medium text-primary-foreground"
        >
          <CalendarHeart className="size-4" aria-hidden="true" />
          Pedir Cita
        </a>
      </div>
    </>
  )
}
