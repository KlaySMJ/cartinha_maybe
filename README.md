# Guild for Hire

Jogo de cartas PVE por turnos. Regras em [docs/regras.md](docs/regras.md).

- **Jogar:** abra o `index.html` com dois cliques. Não precisa de servidor nem de instalação.
- **Depois de editar algo em `src`:** rode `npm run montar` e atualize a página. Com `npm run dev` aberto, isso acontece a cada arquivo salvo. Na primeira vez, rode `npm install` (requer Node.js 20 ou mais novo).
- **Testar as regras:** `npm test`
- **Conferir os dados:** `npm run validar` (também roda ao montar).
- **Estimar a dificuldade:** `npm run simular`. Depois de criar ou mudar cartas, rode antes `npm run treinar`. `npm run classificar` refaz as notas dos contratos
- **Ferramentas de teste** (luta, loja e cartas à escolha): abra `index.html#teste`

## Pastas

| Pasta | Conteúdo |
|---|---|
| `src/data/cards` | Cartas: um arquivo por classe e por rodada de inimigos |
| `src/data/classes`, `passives`, `enemies` | Classes e poderes, passivas, inimigos |
| `src/data/config.js` | Números gerais: vida, mana, mão, rodadas |
| `src/engine/battle` | Regras da luta, sem ligação com a tela |
| `src/engine/ai`, `src/engine/run` | Decisões do inimigo; rodadas, recompensas, Descoberta e Serviço do Dia |
| `src/engine/conquistas.js`, `ficha.js` | Contagem das estatísticas; o que fica salvo entre runs |
| `src/data/contratos.js`, `conquistas.js` | Notas e Características da Guilda; conquistas |
| `src/ui/main.js`, `cenas.js`, `textos.js` | Telas, animações e controles; cor de cada lugar; frases e títulos |
| `src/ui/guilda.js`, `conquistas.js`, `ajustes.js` | Quadro, Ficha, Balcão e Serviço do Dia; conquistas; volumes e velocidade |
| `src/ui/nuvem.js` | Conta e progresso na nuvem, desligados até haver projeto: [docs/login.md](docs/login.md) |
| `src/ui/arte` | Artes novas aprovadas |
| `src/ui/som.js`, `src/ui/sons` | Sons: cada `.mp3` da pasta entra no jogo pelo nome do arquivo. Rode `npm run montar` depois de trocar |
| `src/ui/art` | Desenhos antigos em SVG, usados enquanto a arte nova de cada carta não chega |
| `src/styles` | Estilos e fontes |
| `docs/redesign` | Direção criativa e do visual, ideias de inimigos, brief das imagens e artes em tamanho original |
| `dist` | Jogo montado, gerado a partir de `src`, com imagens e trilha em arquivos separados. Não edite à mão |
| `tests`, `tools` | Testes; montagem e simulador |

**Classe nova:** crie um arquivo em `data/cards`, `data/classes` e `data/passives` e inclua cada um no `index.js` da pasta.
