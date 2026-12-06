# public/assets

Arquivos servidos ao público, organizados por categoria. Cada arquivo é referenciado por um id em `src/config/assets.ts` — componentes nunca apontam para caminhos diretamente.

| Pasta            | Conteúdo |
| ---------------- | -------- |
| `brand/`         | Logotipos (gerados por `npm run assets:brand`) e imagem de compartilhamento |
| `mascots/`       | Mascotes |
| `illustrations/` | Ilustrações de seções |
| `games/`         | Capas e letterings dos jogos (`<slug>-cover.webp`, `<slug>-logo.svg`) |
| `cards/`         | Verso e faces de cartas |
| `textures/`      | Texturas de impressão em tile |
| `icons/`         | Ícones do PWA (gerados) |
| `audio/`         | Efeitos sonoros (fases futuras) |
| `fonts/`         | Reservado. As fontes em uso ficam em `src/assets/fonts/` porque o `next/font` precisa processá-las no build |

Lista completa do que falta: `docs/ASSETS_REQUIRED.md`.
