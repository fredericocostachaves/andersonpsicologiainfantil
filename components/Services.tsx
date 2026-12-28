import { Icon } from "./Icon";
import { serviceGroups, whatsappUrl } from "@/lib/site";

const groupAccents = [
  "bg-lightblue text-primary group-hover/group:bg-primary group-hover/group:text-white",
  "bg-primary text-white group-hover/group:bg-navy",
  "bg-sun text-navy group-hover/group:bg-primary group-hover/group:text-white",
];

export function Services() {
  return (
    <section id="servicos" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="inline-flex rounded-full bg-lightblue px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Serviços
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
              Serviços <span className="text-primary">especializados</span> para
              cada etapa do desenvolvimento
            </h2>
          </div>
          <div className="space-y-4 text-[0.98rem] leading-relaxed text-ink/85 sm:text-base">
            <p>
              Cada queixa ou dificuldade pode demandar um caminho específico de
              avaliação e intervenção. A experiência clínica, aliada ao
              conhecimento científico, possibilita identificar esses diferentes
              caminhos, proporcionando avaliações mais precisas e intervenções
              direcionadas às necessidades de cada criança.
            </p>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {serviceGroups.map((group, index) => (
            <article
              key={group.title}
              className="group/group relative flex flex-col rounded-3xl border border-navy/8 bg-white p-6 shadow-[0_14px_36px_-28px_rgba(15,46,92,0.45)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_50px_-30px_rgba(30,99,214,0.5)] sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-200 ${groupAccents[index % groupAccents.length]}`}
                >
                  <Icon name={group.icon} size={24} />
                </span>
                <div className="pt-0.5">
                  <span className="block text-[0.65rem] font-bold tracking-[0.18em] text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-navy">
                    {group.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                {group.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-navy/8 pt-5">
                {group.services.map((service) => (
                  <li
                    key={service.title}
                    className="flex items-start gap-3 rounded-2xl bg-mist px-4 py-3"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lightblue text-primary">
                      <Icon name={service.icon} size={17} />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-navy">
                      {service.title}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/10 bg-lightblue/70 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
              <Icon name="chat" size={24} />
            </span>
            <div>
              <p className="text-base font-bold text-navy sm:text-lg">
                Não sabe qual serviço é indicado para o seu filho?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">
                Fale com a nossa equipe: a avaliação inicial orienta o melhor
                caminho de cuidado.
              </p>
            </div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(30,99,214,0.8)] transition-all hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon name="whatsapp" size={18} />
            Tirar uma dúvida
          </a>
        </div>
      </div>
    </section>
  );
}
