import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Contraturno } from "@/components/Contraturno";
import { About } from "@/components/About";
import { Clinic } from "@/components/Clinic";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { whatsappUrl } from "@/lib/site";

export default function Home() {
  return (
    <>
      <a
        href="#servicos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main className="flex-1">
        <Hero />
        <Services />
        <Contraturno />
        <About />
        <Clinic />

        <section id="faq" className="relative py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="text-center">
              <span className="inline-flex rounded-full bg-lightblue px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Perguntas frequentes
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
                Perguntas <span className="text-primary">frequentes</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/80 sm:text-base">
                Reunimos as dúvidas mais comuns sobre atendimento, avaliações e
                intervenções. Se a sua pergunta não estiver aqui, fale com a
                gente.
              </p>
            </div>

            <div className="mt-10">
              <Faq />
            </div>

            <p className="mt-8 text-center text-sm text-ink/70">
              Ainda tem dúvidas?{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
              >
                Converse pelo WhatsApp
              </a>
            </p>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-primary p-4 text-white shadow-[0_16px_34px_-12px_rgba(30,99,214,0.85)] transition-all hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
      >
        <Icon name="whatsapp" size={24} />
        <span className="hidden text-sm font-bold sm:inline">
          Fale conosco
        </span>
      </a>
    </>
  );
}
