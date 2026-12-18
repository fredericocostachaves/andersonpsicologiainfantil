import { Icon } from "./Icon";
import { PhotoFrame } from "./PhotoFrame";
import { credenciais, site } from "@/lib/site";

export function About() {
  return (
    <section id="sobre" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-32 w-32 rounded-3xl bg-sun/70"
              />
              <div
                aria-hidden
                className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-sky/20"
              />
              <PhotoFrame
                src="/images/anderson-leal.jpg"
                alt="Anderson Leal, psicólogo, neuropsicólogo e psicopedagogo"
                fallbackTitle="Foto do Anderson Leal"
                fallbackHint="Salve a foto em public/images/anderson-leal.jpg para exibi-la aqui."
                icon="child"
                className="relative aspect-[4/5] w-full shadow-[0_30px_60px_-34px_rgba(15,46,92,0.5)]"
                sizes="(max-width: 1024px) 90vw, 380px"
              />
            </div>

            <div className="relative mt-7 rounded-2xl border border-navy/8 bg-white px-5 py-4 shadow-[0_16px_36px_-28px_rgba(15,46,92,0.4)]">
              <p className="text-base font-bold text-navy">{site.name}</p>
              <p className="mt-0.5 text-sm text-ink/70">
                Psicólogo, Neuropsicólogo e Psicopedagogo
              </p>
              <span className="mt-3 inline-flex rounded-full bg-sun px-3 py-1 text-xs font-bold text-navy">
                {site.crp}
              </span>
            </div>
          </div>

          <div>
            <span className="inline-flex rounded-full bg-lightblue px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Sobre o profissional
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
              Sobre o <span className="text-primary">profissional</span>
            </h2>

            <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-ink/85 sm:text-base">
              <p>
                Psicólogo, neuropsicólogo e psicopedagogo, Anderson Leal reúne
                mais de 10 anos de atuação com crianças com Transtorno do
                Espectro Autista (TEA), transtornos do neurodesenvolvimento e
                dificuldades de aprendizagem.
              </p>
              <p>
                Sua prática clínica integra Terapia Comportamental (ABA) e
                Terapia Cognitivo-Comportamental (TCC), conhecimento científico
                e escuta acolhedora das necessidades da criança, da família e da
                escola, orientando avaliações precisas e intervenções
                individualizadas.
              </p>
            </div>

            <div className="mt-9 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon name="book" size={20} />
              </span>
              <h3 className="text-lg font-bold text-navy sm:text-xl">
                Formação profissional
              </h3>
            </div>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {credenciais.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-navy/5 bg-white px-4 py-3 text-sm leading-relaxed text-ink/85 shadow-[0_8px_24px_-22px_rgba(15,46,92,0.45)]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lightblue text-primary">
                    <Icon name="check" size={13} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
