# Spec — Landing Page Dr. Rhay Bertholdo

## 1. Visão Geral e Objetivo

Landing page profissional, leve e mobile-first para o **Dr. Rhay Bertholdo** (`CRM/SP 239.360`), médico atuante no Litoral Norte de São Paulo (Ilhabela / Caraguatatuba) e por telemedicina.

- **Objetivo principal:** Substituir o uso do Linktree na bio do Instagram (`@drrhaybertholdo`) por um consultório digital alinhado à identidade visual autoral da marca, qualificando o paciente antes do contato no WhatsApp.
- **Hospedagem alvo:** **Cloudflare Pages** (principal) e **GitHub Pages** (espelho, via GitHub Actions publicando `public/`) (plano gratuito, site estático na Fase 1, preparado para evoluir com `/functions` na Fase 2 sem migração).
- **Escopo atual (Fase 1 — MVP para fechamento e publicação):** Front-end estático 100% client-side + formulário simples de pré-triagem com envio direto via `wa.me` (`5512991755545`).
- **Fora de escopo na Fase 1 (não implementar agora):** Banco de dados, login, API oficial do WhatsApp, pagamentos integrados e upload de exames.

## 2. Posicionamento, Voz e Restrições de Conteúdo

- **Arquétipo:** Explorador (liberdade, movimento, natureza, jiu-jitsu/Black Belt, corrida, musculação, Harley Rider) + Companheiro (acolhimento, proximidade, sem jaleco frio).
- **Tom de voz:** Humano, leve, direto e baseado em ciência. Sem terrorismo nutricional, sem linguagem agressiva de vendas e sem jargão clínico inacessível.
- **Frases-âncora da marca:** *"Viver bem é o melhor remédio"*, *"Saúde não nasce só no consultório. Começa no jeito que você vive"*, *"Fluxo, equilíbrio e constância. Nada forçado. Nada perfeito. Só real."*
- **Não incluir:** Menções a skate ou natação (não fazem parte da marca atual no feed), bancos de imagem genéricos de medicina (estetoscópio, fita métrica), ou promessas de resultado garantido.

### Conformidade Médica (CFM) e Privacidade (LGPD)

- Exibir `Dr. Rhay Bertholdo • Médico • CRM/SP 239.360` de forma visível no cabeçalho e rodapé.
- Proibido: promessas de resultado garantido, descontos/promoções agressivas ou fotos sensacionalistas de "antes e depois".
- Ao mencionar terapias injetáveis (ex: canetas emagrecedoras / Tirzepatida), manter caráter estritamente informativo, deixando claro que toda indicação depende de avaliação médica individualizada.
- **Sigilo e LGPD:** Como a Fase 1 não usa banco de dados e envia o resumo via URL `wa.me`, **nunca coletar** CPF, endereço residencial completo, diagnósticos clínicos detalhados, lista de medicamentos ou anexos de exames no formulário público. Coletar apenas dados logísticos/comerciais de agendamento, com checkbox de consentimento LGPD e link para Política de Privacidade enxuta no rodapé.

## 3. Sistema Visual (Design Tokens)

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `color-forest` | `#1B2618` | Hero, seções de contraste e rodapé |
| `color-forest-deep` | `#121A10` | Fundos secundários escuros e rodapé |
| `color-sand` | `#F4EFE6` | Fundo principal das seções de leitura |
| `color-sand-light` | `#FAF7F2` | Cards e superfícies elevadas |
| `color-graphite` | `#1E1F1E` | Textos principais sobre fundo claro |
| `color-terracotta` | `#994E30` | Botões CTA primários e destaques sutis (escurecido de `#B05E3C` para WCAG AA; `#D07B57` sobre fundo verde; `#B05E3C` no anel de foco) |
| `color-sage` | `#6F7F63` | Tags, ícones secundários e bordas leves |

- **Tipografia:** Títulos em serifada editorial (`Fraunces`) + corpo e interface em sans-serif limpa (`Inter`).
- **Performance:** Mobile-first (85%+ do tráfego vem do Instagram no 4G). Imagens otimizadas (`.webp` ou `.jpg` comprimido), zero cenas 3D pesadas que travem no celular; manter apenas profundidade 3D sutil por CSS (`perspective` / `tilt`) no card principal.

## 4. Arquitetura de Seções

1. **Header fixo minimalista:** Logo/monograma `R` + nome e `CRM/SP 239.360` + links de âncora (`Filosofia`, `Atuação`, `Sobre`, `Acompanhamento`, `Dúvidas`) + CTA `Agendar avaliação`.
2. **Hero:** Headline da marca, subheadline clara, CTA primário e **Card Interativo "No Consultório ↔ Na Vida Real"** (slider de comparação + botões de alternância rápida entre foto de estúdio e foto lifestyle/Harley, com inclinação 3D sutil no desktop).
3. **Filosofia (Manifesto):** Bloco curto sobre os 3 pilares da marca: **Fluxo**, **Equilíbrio** e **Constância**.
4. **Áreas de Atuação (4 abas/cards interativos):**
   - **Emagrecimento Médico:** Estratégias com ou sem terapias injetáveis, proteção de massa muscular e prevenção de efeito rebote.
   - **Endocrinopatias & Metabolismo:** Hipotireoidismo, esteatose hepática, vitamina B12, cansaço e resistência à insulina.
   - **Hormonologia & Energia:** Saúde hormonal masculina (testosterona) e feminina (menopausa/TRH) com critério científico.
   - **Músculo & Longevidade 30+:** Combate à sarcopenia, força nos treinos, corrida e envelhecimento ativo.
5. **Sobre o Dr. Rhay:** Arte da identidade visual oficial + bio autêntica conectando medicina, movimento (musculação, corrida, jiu-jitsu, Harley) e atuação no Litoral Norte + telemedicina.
6. **Como Funciona o Acompanhamento:** 3 etapas claras (*Escuta e investigação → Plano sob medida → Evolução contínua*).
7. **FAQ (Accordion):** Atendimento presencial vs. online, acompanhamento de canetas emagrecedoras (visão ética CFM), consulta particular com nota para reembolso e exames recentes.
8. **CTA Final + Rodapé CFM/LGPD:** Chamada leve para iniciar pré-agendamento, dados regulatórios e Política de Privacidade.

## 5. Especificação do Formulário Simples (Fase 1)

Pode funcionar em **modal** (acionado pelos CTAs) e/ou em uma **seção dedicada** antes do rodapé.

### Campos obrigatórios e opcionais

| Campo | Tipo | Obrigatório | Observação |
| :--- | :--- | :--- | :--- |
| Nome | `text` | Sim | Como o paciente prefere ser chamado |
| Principal objetivo | Seleção única (4 opções) | Sim | Emagrecimento, Saúde Metabólica, Hormonologia & Energia, Músculo & Longevidade 30+ |
| Formato | Seleção única (2 opções) | Sim | Presencial (Litoral Norte SP) ou Online (Telemedicina) |
| Preferência de turno | Seleção única (3 opções) | Não | Manhã, Tarde ou Indiferente |
| Consentimento LGPD | `checkbox` | Sim | Aceite de envio para contato de agendamento |

### Comportamento de envio

- Gerar prévia em tempo real da mensagem estruturada.
- Ao submeter, abrir `https://wa.me/5512991755545?text=<mensagem_codificada>` em nova aba (`noopener,noreferrer`) e exibir link clicável de reserva caso o navegador bloqueie pop-ups.
- Manter a mensagem abaixo de 600 caracteres para compatibilidade total em iOS/Android.

## 6. Estrutura do Repositório (Cloudflare Pages)

```text
/
├── docs/
│   └── spec.md                # Esta especificação (fonte de verdade)
├── public/                    # Pasta de build/publicação no Cloudflare Pages
│   ├── index.html
│   ├── assets/                # Imagens otimizadas (.webp/.jpg) e favicon
│   └── privacidade.html       # Política de Privacidade enxuta (LGPD)
├── src/site.css + tailwind.config.cjs  # Fonte do CSS (gera public/assets/css/site.css, commitado)
├── tests/                     # node --test (mensagem do WhatsApp)
├── .github/workflows/pages.yml  # Deploy no GitHub Pages
└── functions/                 # Reservado para Fase 2 (Cloudflare Pages Functions)
    └── .gitkeep
```

### Configuração de Deploy no Cloudflare Pages

- **Build command:** *(vazio, se HTML estático puro)*
- **Build output directory:** `public`
- **Domínio personalizado:** Configurar após aprovação do cliente (ex: `drrhaybertholdo.com.br`), com SSL/HTTPS automático da Cloudflare.

## 7. Roadmap — Fase 2 (Somente Após Aprovação do Cliente)

Implementar apenas depois da reunião com o Dr. Rhay e confirmação do fluxo interno da clínica:

- **Backup de lead sem perder desistentes:** Criar `/functions/api/lead.js` (Pages Function gratuita até 100k req/dia) disparando notificação para e-mail da clínica (Resend/Brevo) ou Bot do Telegram com botão 1-clique `wa.me` para a atendente, mantendo chaves em *Environment Variables*.
- **Integração de agenda/prontuário:** Plugar link de agendamento ou pré-anamnese do prontuário eletrônico que a clínica já utiliza.
- **API Oficial do WhatsApp (Meta Cloud API):** Opcional para disparo direto via template de utilidade (custo aproximado de R\$ 0,035/mensagem no Brasil, exige Meta Business verificada).

## 8. Critérios de Aceite (Checklist para o Agente)

- [ ] Layout responsivo sem scroll horizontal em mobile (360px), tablet e desktop.
- [ ] Contraste legível (WCAG AA) em todos os botões, textos e abas.
- [ ] Card interativo "No Consultório ↔ Na Vida Real" funcional por toque e mouse.
- [ ] Formulário valida campos obrigatórios e checkbox LGPD antes de abrir `wa.me/5512991755545`.
- [ ] Zero erros no console do navegador e nenhuma dependência de backend na Fase 1.
- [ ] `CRM/SP 239.360` e aviso informativo (CFM) visíveis no rodapé.
