import { Icon } from "./Icon";
import { site, whatsappUrl } from "@/lib/site";

export function Contact() {
  return (
    <section id="contato" className="relative pb-16 pt-6 lg:pb-20 lg:pt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-navy px-6 py-11 shadow-[0_30px_60px_-30px_rgba(15,46,92,0.6)] sm:px-10 lg:px-14 lg:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/25 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sun/15 blur-2xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
                <span className="h-2 w-2 rounded-full bg-sun" />
                Fale com a equipe
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Vamos cuidar juntos do desenvolvimento do seu filho?
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
                Agende uma avaliação ou tire suas dúvidas sobre os serviços.
                Cada criança é única, e o cuidado também pode ser.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-lightblue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                >
                  <Icon name="whatsapp" size={20} />
                  Agendar pelo WhatsApp
                </a>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                >
                  Rever os serviços
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
                  <Icon name="instagram" size={24} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                    Instagram
                  </span>
                  <span className="block truncate text-sm font-bold text-white">
                    @anderson.psicoinfantil
                  </span>
                </span>
                <Icon
                  name="arrow"
                  size={18}
                  className="shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white"
                />
              </a>

              <a
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
                  <Icon name="youtube" size={24} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                    YouTube
                  </span>
                  <span className="block truncate text-sm font-bold text-white">
                    @anderson.psicoinfantil
                  </span>
                </span>
                <Icon
                  name="arrow"
                  size={18}
                  className="shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white"
                />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
                  <Icon name="pin" size={24} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                    {site.clinicName}
                  </span>
                  <span className="block text-sm font-bold leading-snug text-white">
                    {site.address}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
