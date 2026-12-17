# CLAUDE.md

Landing page do **Dr. Rhay Bertholdo** (médico, CRM/SP 239.360, Litoral Norte de SP + telemedicina).
Substitui o Linktree do Instagram e leva o paciente ao WhatsApp com uma mensagem de pré-triagem.
Fonte de verdade de conteúdo, design e escopo: `docs/spec.md`. Leia antes de mudar texto ou layout.

## Estrutura

```text
public/                 # o que vai ao ar (raiz do site nos dois hosts)
  index.html            # página única
  privacidade.html      # Política de Privacidade (LGPD), linkada no formulário e no rodapé
  404.html              # relativa: estilizada para URLs erradas a um nível da raiz
  _headers              # só Cloudflare: CSP, segurança e cache
  robots.txt, favicon.svg
  assets/css/site.css   # GERADO pelo Tailwind e commitado (não editar à mão)
  assets/js/main.js     # interações (módulo ES, sem dependências)
  assets/js/wa.js       # número do WhatsApp, validação e montagem da mensagem
  assets/img/           # .webp (página) + identidade.jpg (og:image)
  assets/fonts/         # Fraunces + Inter (woff2, subconjunto latino, OFL), sem Google Fonts
src/site.css            # fonte do CSS: diretivas Tailwind + CSS próprio
tailwind.config.cjs     # tokens de cor/fonte (docs/spec.md §3)
tests/                  # node --test
functions/              # reservado: Cloudflare Pages Functions (Fase 2)
.github/workflows/pages.yml  # deploy no GitHub Pages
```

## Comandos

- `npm install` uma vez (só dev: Tailwind CLI e lucide-static).
- `npm run build:css`: **rode sempre que mudar classes** em HTML/JS ou `src/site.css`, e commite `public/assets/css/site.css`.
- `npm test`: testes da mensagem do WhatsApp (rodam também no CI do GitHub Pages, em Node 24).
- `npm run serve`: http://localhost:8080 servindo `public/`.

## Regras do projeto

- **Sem build no host.** Os dois hosts publicam `public/` como está. Por isso o CSS gerado fica no git.
- **Caminhos relativos** (`assets/...`, `privacidade.html`, `./`) em todas as páginas, inclusive a `404.html`. Assim o site funciona em `usuario.github.io/repo/`, em `*.pages.dev` e em domínio próprio.
- **Nada de terceiros no navegador**: fontes, scripts e imagens vêm do próprio site. A política de privacidade afirma isso.
- **CSP rígida** (`public/_headers`): nada de `<script>` ou `<style>` inline, nem atributo `style="..."` ou `onclick`. Estado inicial vai no CSS, comportamento no `main.js`. Nova origem externa (analytics, API, iframe) exige atualizar a CSP.
- **Ícones:** sprite no topo do `index.html` (`<symbol id="i-<nome>">`, copiado de `node_modules/lucide-static/icons/<nome>.svg`). Uso: `<svg class="w-4 h-4" aria-hidden="true"><use href="#i-<nome>"/></svg>`. Ícone novo = um `<symbol>` novo. Sem CDN do Lucide nem do Tailwind.
- **Peças repetidas** (`btn-primary`, `kicker`, `tag`, `card`, `pill`, `pillar-*`, `step`, `faq`, `chip`, `field-label`, `check-list`) ficam em `@layer components` no `src/site.css`. Ajuste o visual ali, não em cada cópia. `group` não pode ir no `@apply`: fica no HTML.
- **Estado visual por atributo, não por classe no JS:** botões de alternância usam `aria-pressed` + variantes `aria-pressed:`; o JS só troca o atributo.
- **Formulário = HTML nativo:** objetivo, formato e turno são `<input type="radio">` dentro de `<label class="chip">` (estilo via `has-[:checked]:`). O JS lê tudo com `FormData`; não existe estado paralelo.
- **Slider do hero:** uma variável CSS `--pos` move foto e divisória; `MODES` + `modeFor()` no `main.js` decidem legenda e botão ativo pela mesma faixa.
- **Componentes nativos:** modal = `<dialog>` + `showModal()`; FAQ = `<details name="faq">`; painéis de Áreas de Atuação ficam todos no HTML (o JS só alterna `hidden`), para o Google indexar.
- **Contraste AA:** texto/botão usa `terracotta` (#994E30); sobre fundo verde use `text-terracotta-light`. A terracota original #B05E3C só no anel de foco. Rode `impeccable detect --json public` depois de mexer em cores.
- Classes Tailwind montadas no JS precisam aparecer **inteiras** como string no arquivo (o Tailwind escaneia `public/**/*.html` e `public/assets/js/**/*.js`).
- Número do WhatsApp e texto da mensagem: só em `assets/js/wa.js`. Mensagem com no máximo 600 caracteres.
- Imagens novas: `.webp`, largura até ~1000px, com `width`/`height`; `loading="lazy"` fora do hero.

## Conformidade (não negociável)

- **Texto:** nada de "sem efeito rebote", "resultados que permanecem" ou similares (soa como garantia); hormônio só com "deficiência confirmada e indicação clínica", nunca para performance ou estética. Não chamar o Dr. Rhay de especialista (endocrinologista etc.) sem RQE: usar "áreas de atuação".
- **CFM (Res. 2.336/2023):** sem promessa de resultado, sem "antes e depois", sem promoções. Terapias injetáveis (canetas, tirzepatida) só com caráter informativo e "depende de avaliação individualizada". `CRM/SP 239.360` visível no header e no rodapé.
- **LGPD:** o formulário coleta só nome, objetivo, formato e turno. Nunca adicionar CPF, endereço, diagnóstico, medicamentos ou upload de exames. Checkbox de consentimento obrigatório. Qualquer novo dado ou destino (servidor, e-mail, bot) exige atualizar `privacidade.html`.
- Marca: sem skate/natação, sem fotos de banco de imagem médico genérico. Tom humano, leve, baseado em ciência.

## Deploy

- **Cloudflare Pages:** conectar o repositório; build command vazio; output directory `public`. `_headers` e `functions/` são lidos automaticamente.
- **GitHub Pages:** Settings → Pages → Source: *GitHub Actions*. O workflow roda os testes, falha se o `site.css` commitado estiver desatualizado, e publica `public/` a cada push em `main`. O GitHub ignora `_headers` (sem CSP lá) e não executa `functions/`.
- Domínio próprio: escolher **um** host como principal (recomendado Cloudflare, por causa de headers e Functions); o outro fica como espelho/preview. Ao definir o domínio, trocar a URL do `og:image` (hoje aponta para a prévia no GitHub Pages) e criar `sitemap.xml`.
- **Prévia atual:** https://dmpmuniz.github.io/dr-rhay-proposta/ (repositório `dmpmuniz/dr-rhay-proposta`, Pages em modo GitHub Actions).

## Futuro: chatbot simples no WhatsApp (Fase 2)

O bot **não depende da página**: é um webhook que o WhatsApp chama. O site continua só abrindo `wa.me`.
GitHub Pages é estático e não roda backend, então o bot vive no **Cloudflare**.

Caminho recomendado (menor peça que funciona):
1. Meta WhatsApp Cloud API (número verificado em conta Meta Business).
2. `functions/api/whatsapp.js` (Pages Function) ou um Worker separado:
   - `GET`: verificação do webhook (`hub.mode`, `hub.verify_token`, devolver `hub.challenge`).
   - `POST`: **validar `X-Hub-Signature-256`** (HMAC-SHA256 do corpo com o App Secret) antes de qualquer coisa; responder 200 rápido.
   - Respostas por menu fixo (horários, presencial x online, valores/reembolso, "falar com a equipe"), reutilizando os textos do FAQ. Encaminhar para humano qualquer pergunta clínica.
   - Enviar resposta via `POST https://graph.facebook.com/<versão>/<PHONE_NUMBER_ID>/messages`.
3. Segredos (`WHATSAPP_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN`) só em *Environment Variables* do Cloudflare, nunca no repositório.
4. Estado de conversa, se precisar: Cloudflare KV ou D1. Guardar o mínimo, sem dados de saúde, e atualizar `privacidade.html`.
5. Se usar um LLM para respostas livres: sem orientação médica, sem diagnóstico, sempre oferecer contato humano; registrar isso na política.

Mensagens fora da janela de 24h exigem template aprovado pela Meta (cobrado por mensagem).
