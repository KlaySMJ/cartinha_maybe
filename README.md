# Guild for Hire

Jogo de cartas PVE por turnos. Regras em [docs/regras.md](docs/regras.md).

- **Jogar:** abra o `index.html` com dois cliques. Não precisa de servidor nem de instalação.
- **Depois de editar algo em `src`:** rode `npm run montar` e atualize a página. Com `npm run dev` aberto, isso acontece a cada arquivo salvo. Na primeira vez, rode `npm install` (requer Node.js 20 ou mais novo).
- **Testar as regras:** `npm test`
- **Estimar a dificuldade:** `npm run simular`

## Pastas

| Pasta | Conteúdo |
|---|---|
| `src/data/cards` | Cartas: um arquivo por classe e por rodada de inimigos |
| `src/data/classes`, `passives`, `enemies` | Classes e poderes, passivas, inimigos |
| `src/data/config.js` | Números gerais: vida, mana, mão, rodadas |
| `src/engine/battle` | Regras da luta, sem ligação com a tela |
| `src/engine/ai`, `src/engine/run` | Decisões do inimigo; rodadas e recompensas |
| `src/ui/screens`, `components`, `battle` | Telas, peças reutilizáveis e a tela de luta |
| `src/ui/art` | Desenhos em SVG: personagens por classe e inimigo, ícones e objetos do balcão. Carta sem desenho usa o emoji |
| `src/styles` | Estilos, na mesma divisão |
| `dist` | Jogo montado, gerado a partir de `src`. Não edite à mão |
| `tests`, `tools` | Testes; montagem e simulador |

**Classe nova:** crie um arquivo em `data/cards`, `data/classes` e `data/passives` e inclua cada um no `index.js` da pasta.
