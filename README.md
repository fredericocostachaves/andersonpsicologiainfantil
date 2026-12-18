# Anderson Leal — Psicologia e Educação

Site institucional de Anderson Leal (Psicologia e Educação – Serviços Infantis Integrados), em Teresina – PI.

## Como rodar

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Personalização

- **Fotos:** adicione as imagens em `public/images/` com os nomes:
  - `anderson-leal.jpg` — foto do profissional
  - `clinica.jpg` — foto da fachada da clínica

  Enquanto as imagens não estiverem presentes, o site exibe um marcador visual no lugar.
- **WhatsApp:** já configurado em `lib/site.ts` (`whatsappNumber: "+5586999996675"`), conforme o link oficial da clínica (`https://wa.me/+5586999996675`).
- **Conteúdo:** textos de serviços, formação, contraturno e perguntas frequentes ficam em `lib/site.ts`.
- **Cores e fonte:** definidas em `app/globals.css` (Arial em todo o site).
