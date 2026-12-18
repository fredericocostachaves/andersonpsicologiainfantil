import { Icon } from "./Icon";
import { whatsappUrl } from "@/lib/site";

const heroStats = [
  { value: "10+", label: "anos de experiência clínica" },
  { value: "0–14", label: "anos de idade atendidos" },
  { value: "1:1", label: "planejamento individualizado" },
];

const heroAreas = [
  { label: "Avaliação", icon: "clipboard" as const },
  { label: "Intervenção", icon: "puzzle" as const },
  { label: "Contraturno", icon: "school" as const },
  { label: "Família", icon: "family" as const },
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-lightblue/80 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 bottom-0 h-[26rem] w-[26rem] rounded-full bg-sky/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-bold text-navy shadow-[0_8px_24px_-16px_rgba(15,46,92,0.5)] sm:text-[0.8rem]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sun" />
            </span>
            Atendimentos na Nacido Contigo
          </p>

          <h1 className="mt-6 text-[2.35rem] font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.45rem]">
            Psicologia e <span className="text-primary">Educação</span>
            <span className="mt-1 block text-[1.75rem] leading-tight text-navy sm:text-4xl lg:text-[2.6rem]">
              Serviços Infantis Integrados
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
            Em mais de 10 anos acompanhando crianças com diferentes transtornos
            do neurodesenvolvimento e dificuldades de aprendizagem, Anderson
            Leal desenvolveu um conjunto de serviços especializados para
            acolher cada criança e sua família.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(30,99,214,0.75)] transition-all hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
            >
              <Icon name="whatsapp" size={20} />
              Agendar avaliação
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-white px-7 py-4 text-sm font-bold text-primary transition-all hover:border-primary hover:bg-lightblue/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
            >
              Conhecer os serviços
              <Icon name="arrow" size={18} />
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-navy/10 pt-7">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-bold text-primary sm:text-[1.7rem]">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-ink/70 sm:text-[0.8rem]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto h-[430px] w-full max-w-[430px] sm:h-[480px]">
          <div
            aria-hidden
            className="absolute inset-x-6 bottom-0 top-8 rounded-[2.6rem] bg-lightblue"
          />
          <div className="absolute inset-x-0 bottom-8 top-0 flex flex-col justify-between overflow-hidden rounded-[2.6rem] border border-white bg-gradient-to-br from-white via-mist to-lightblue p-7 shadow-[0_34px_70px_-34px_rgba(15,46,92,0.45)]">
            <div
              aria-hidden
              className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sun/25"
            />
            <div
              aria-hidden
              className="absolute -left-10 bottom-16 h-32 w-32 rounded-full bg-sky/15"
            />

            <div className="relative flex items-center justify-between">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-primary">
                Cuidado integrado
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-navy">
                <Icon name="bulb" size={16} />
              </span>
            </div>

            <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-white shadow-[0_20px_40px_-22px_rgba(15,46,92,0.45)] ring-8 ring-white/70">
              <span className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-sky/40 text-primary">
                <Icon name="child" size={72} />
              </span>
              <span className="absolute -right-1 top-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
                <Icon name="puzzle" size={20} />
              </span>
              <span className="absolute -left-2 bottom-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-lightblue text-primary shadow-md">
                <Icon name="book" size={20} />
              </span>
            </div>

            <div className="relative grid grid-cols-2 gap-2.5">
              {heroAreas.map((area) => (
                <div
                  key={area.label}
                  className="flex items-center gap-2 rounded-xl border border-white bg-white/85 px-3 py-2.5 text-xs font-bold text-navy shadow-sm"
                >
                  <Icon name={area.icon} size={16} className="text-sky" />
                  {area.label}
                </div>
              ))}
            </div>
          </div>

          <div className="animate-floaty absolute -left-2 top-16 flex items-center gap-2.5 rounded-2xl border border-navy/5 bg-white px-4 py-3 shadow-[0_18px_35px_-18px_rgba(15,46,92,0.45)] sm:-left-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lightblue text-primary">
              <Icon name="sprout" size={18} />
            </span>
            <span className="text-xs font-bold leading-tight text-navy">
              Intervenção
              <span className="block text-[0.7rem] font-normal text-ink/70">
                precoce
              </span>
            </span>
          </div>

          <div className="animate-floaty-slow absolute -right-2 bottom-2 flex items-center gap-2.5 rounded-2xl border border-navy/5 bg-white px-4 py-3 shadow-[0_18px_35px_-18px_rgba(15,46,92,0.45)] sm:-right-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sun text-navy">
              <Icon name="check" size={18} />
            </span>
            <span className="text-xs font-bold leading-tight text-navy">
              Acompanhamento
              <span className="block text-[0.7rem] font-normal text-ink/70">
                contínuo
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
