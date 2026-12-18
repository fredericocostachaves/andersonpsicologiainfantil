import { Icon } from "./Icon";
import { PhotoFrame } from "./PhotoFrame";
import { site, whatsappUrl } from "@/lib/site";

export function Clinic() {
  return (
    <section id="clinica" className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-[2.5rem] border border-navy/5 bg-white p-6 shadow-[0_28px_60px_-42px_rgba(15,46,92,0.4)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-sun/80"
              />
              <PhotoFrame
                src="/images/clinica.jpg"
                alt="Fachada da Clínica Nacido Contigo, em Teresina – PI"
                fallbackTitle="Foto da fachada da clínica"
                fallbackHint="Salve a foto em public/images/clinica.jpg para exibi-la aqui."
                icon="school"
                className="relative aspect-[4/3] w-full"
                sizes="(max-width: 1024px) 95vw, 550px"
              />
            </div>

            <div>
              <span className="inline-flex rounded-full bg-lightblue px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Atendimentos na {site.clinicName}
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
                A <span className="text-primary">clínica</span>
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/85 sm:text-base">
                Os atendimentos acontecem na {site.clinicName}, na região do
                Jóquei, em Teresina – PI, em um ambiente pensado para acolher
                crianças e suas famílias.
              </p>

              <div className="mt-6 flex items-start gap-4 rounded-2xl bg-mist px-5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <Icon name="pin" size={22} />
                </span>
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink/50">
                    Endereço
                  </p>
                  <p className="mt-1 text-base font-bold leading-snug text-navy">
                    {site.address}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-white px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:border-primary hover:bg-lightblue/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name="pin" size={18} />
                  Ver localização
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(30,99,214,0.8)] transition-all hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name="whatsapp" size={18} />
                  Falar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
