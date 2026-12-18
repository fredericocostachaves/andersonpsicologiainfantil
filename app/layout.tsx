import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "Anderson Leal | Psicologia Infantil e Educação — Teresina, PI",
    template: "%s | Anderson Leal",
  },
  description:
    "Psicologia e Educação – Serviços Infantis Integrados. Mais de 10 anos acompanhando crianças com transtornos do neurodesenvolvimento e dificuldades de aprendizagem em Teresina, PI.",
  keywords: [
    "psicologia infantil",
    "neuropsicologia infantil",
    "psicopedagogia",
    "ABA",
    "intervenção precoce",
    "contraturno escolar",
    "Teresina",
    "Anderson Leal",
  ],
  openGraph: {
    title: "Anderson Leal | Psicologia e Educação",
    description:
      "Serviços infantis integrados: avaliação neuropsicológica e psicopedagógica, intervenção ABA, intervenção precoce, treinamento parental e contraturno escolar especializado.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E63D6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
