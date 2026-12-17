# Dr. Rhay Bertholdo · Landing page

Site estático (HTML + Tailwind compilado + JS sem dependências) publicado a partir de `public/`.

```bash
npm install          # só ferramentas de desenvolvimento
npm run serve        # http://localhost:8080
npm run build:css    # após mudar classes/estilos; commitar public/assets/css/site.css
npm test
```

## Publicação

| Host | Configuração |
| --- | --- |
| Cloudflare Pages | Build command: *(vazio)* · Output directory: `public` |
| GitHub Pages | Settings → Pages → Source: **GitHub Actions** (workflow `.github/workflows/pages.yml`) |

Especificação completa em [`docs/spec.md`](docs/spec.md). Regras para agentes e roadmap do chatbot de WhatsApp em [`CLAUDE.md`](CLAUDE.md).
