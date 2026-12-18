import { Icon } from "./Icon";
import { navigation, site, whatsappUrl } from "@/lib/site";

const footerServices = [
  "Avaliação Neuropsicológica",
  "Intervenção ABA",
  "Intervenção Precoce",
  "Treinamento Parental",
  "Avaliação Psicopedagógica",
  "Contraturno Escolar Especializado",
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1.15fr]">
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                <Icon name="child" size={22} />
              </span>
              <span className="leading-tight">
                <span className="block text-[1.05rem] font-bold tracking-tight text-white">
                  {site.name}
                </span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-sky">
                  {site.tagline}
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {site.subtitle}. Cuidado especializado para crianças e
              adolescentes, com avaliação precisa e intervenção individualizada.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Anderson Leal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Icon name="instagram" size={18} />
              </a>
              <a
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube de Anderson Leal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Icon name="youtube" size={18} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Anderson Leal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Icon name="whatsapp" size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">
              Serviços
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((item) => (
                <li key={item}>
                  <a
                    href="#servicos"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">
              Contato
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="pin"
                  size={18}
                  className="mt-0.5 shrink-0 text-sky"
                />
                <span>
                  <strong className="block font-bold text-white">
                    {site.clinicName}
                  </strong>
                  {site.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="check" size={18} className="shrink-0 text-sky" />
                <span>{site.crp}</span>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon name="whatsapp" size={17} />
                  Agendar avaliação
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name} — {site.tagline}. Todos os direitos reservados.
          </p>
          <p>
            {site.subtitle} • {site.crp}
          </p>
        </div>
      </div>
    </footer>
  );
}
