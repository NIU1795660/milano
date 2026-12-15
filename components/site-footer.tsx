import { InstagramIcon } from '@/components/instagram-icon'
import { salon } from '@/lib/salon'

export function SiteFooter() {
  return (
    <footer className="bg-foreground px-5 pt-16 pb-28 text-background md:px-8 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex flex-col gap-2">
            <span className="font-serif text-5xl">Milano Perruqueria</span>
            <span className="text-sm md:text-xs uppercase tracking-[0.2em] text-background/70">
              Salón Unisex · Coloristas
            </span>
            <p className="mt-3 max-w-xs text-base md:text-sm leading-relaxed text-background/70">
              Diagnóstico capilar personalizado y cuidado con productos orgánicos en Badalona.
            </p>
          </div>

          <div className="grid gap-8 text-base md:text-sm sm:grid-cols-3 md:gap-12">
            <div className="flex flex-col gap-2">
              <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-background/60">Dirección</p>
              <a href={salon.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {salon.address}
                <br />
                {salon.city}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-background/60">Teléfono</p>
              <a href={salon.phoneHref} className="hover:underline">
                {salon.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm md:text-xs uppercase tracking-[0.2em] text-background/60">Síguenos</p>
              <a
                href={salon.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-background/15 pt-6 text-sm md:text-xs leading-relaxed text-background/60 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {salon.name}. Todos los derechos reservados.
          </p>
          <p className="max-w-xl">
            Aviso legal: los datos facilitados en la solicitud de cita se usan únicamente para
            contactar contigo y gestionar tu reserva. No se ceden a terceros.
          </p>
        </div>
      </div>
    </footer>
  )
}
