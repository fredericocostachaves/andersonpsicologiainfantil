import { Icon } from "./Icon";
import { contraturnoItems, whatsappUrl } from "@/lib/site";

export function Contraturno() {
  return (
    <section id="contraturno" className="relative py-6 lg:py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-lightblue px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/50"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-sky/15"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                <Icon name="bulb" size={14} />
                Destaque
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
                Como funciona o{" "}
                <span className="text-primary">contraturno escolar</span>?
              </h2>
              <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-ink/85 sm:text-base">
                <p>
                  Mais do que um reforço escolar, é um serviço integrado que
                  auxilia na realização das tarefas e oferece suporte
                  individualizado às dificuldades de aprendizagem identificadas
                  durante a avaliação da criança.
                </p>
                <p>
                  Contamos também com um serviço de Educação Especializada,
                  destinado a crianças com autismo, deficiência intelectual e
                  outras condições do neurodesenvolvimento que demandam suporte
                  educacional específico. Por meio de planos individualizados e
                  integrados às intervenções baseadas em ABA, buscamos
                  desenvolver habilidades cognitivas, acadêmicas, comunicativas
                  e socioemocionais, favorecendo a aprendizagem, a autonomia e o
                  desenvolvimento integral da criança.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(30,99,214,0.8)] transition-all hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon name="whatsapp" size={18} />
                Agendar avaliação psicopedagógica
              </a>
            </div>

            <div className="rounded-3xl border border-white bg-white p-6 shadow-[0_24px_50px_-30px_rgba(15,46,92,0.4)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <Icon name="school" size={24} />
                </span>
                <h3 className="text-lg font-bold leading-snug text-navy">
                  Contraturno Escolar Especializado
                </h3>
              </div>

              <ul className="mt-6 space-y-3.5">
                {contraturnoItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lightblue text-primary">
                      <Icon name="check" size={14} />
                    </span>
                    <span className="text-sm leading-relaxed text-ink/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2 rounded-2xl bg-mist px-4 py-3 text-xs leading-relaxed text-ink/70">
                <Icon
                  name="clipboard"
                  size={18}
                  className="shrink-0 text-sky"
                />
                O primeiro passo é a avaliação psicopedagógica, que orienta os
                objetivos e as estratégias de ensino.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
