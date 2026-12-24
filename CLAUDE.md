# Guild for Hire: contexto e progresso

@AGENTS.md

Siga as instruções de `AGENTS.md` antes de qualquer tarefa. Este arquivo guarda o estado do projeto. Atualizado em 24/12/2026.

## O projeto

Jogo de cartas roguelite para navegador, em JavaScript puro com esbuild. K fala português do Brasil: responda em português e de forma direta.

- **Jogar:** abrir `index.html` com dois cliques. `dist` vai para o repositório porque é o jogo montado.
- **Depois de editar `src`:** `npm install` (só na primeira vez), `npm run montar` e `npm test`.
- **Regras:** `docs/regras.md`. O motor (`src/engine`, `src/data`) não depende da tela. Regra do jogo só muda com aprovação de K.

## Feito até agora

- **Visual novo** no lugar do antigo, ligado ao motor original: `src/ui/main.js`, `cenas.js`, `textos.js` e `src/styles/jogo.css`.
- **Artes novas:** Caçador, Goblin Estagiário, Rei dos Ratos e porão. O resto usa os desenhos antigos (`src/ui/art`) como provisórios, de propósito.
- **Sons:** 17, feitos no ElevenLabs (fluxo "Guild for Hire: efeitos sonoros"), em `src/ui/sons`. O nome do arquivo é o nome do som. Volumes em `src/ui/som.js`.
- **Últimas correções:** golpe do inimigo de frente para a tela, botão de sair, letras centralizadas, habilidade do chefe com ícone, destaque da mão refeito, teclas 1 a 7, suor e tremor com pouca vida, herói e chefe animados, esteira das rodadas na tela de missão.
- **Frases:** 51 reescritas em `textos.js`. As que ficam em `fine`, em `src/data/cards`, são anteriores e não devem mudar sem pedido.

## Decisões de K

- **Tema:** fantasia medieval, dias de hoje e cultura pop. Trabalho é só um dos temas. Exemplo dele: um urso chamado Silverpaw, referência ao Johnny Silverhand.
- **Contorno de quem pode agir:** azul claro, nunca amarelo.
- **Mira:** linha tracejada rosa do jogo antigo.
- **Luta:** chefe grande no meio e carta em foco grande na esquerda. Sem "Últimas ações", sem botão de recomeçar e sem a dica "ou ataque com o goblin".
- **Mesa inimiga vazia:** clicar na criatura já ataca o chefe.
- **Tela de missão:** só o resumo da habilidade. Sem a vida do jogador e sem "O que esperar".
- **Não aprovado:** `docs/redesign/04_PROPOSTAS_NAO_APROVADAS.md` e os inimigos de `docs/redesign/06_DIRECAO_E_IDEIAS.md`.

## Em andamento: ir até a rodada 5

Pedido de K, ainda não começado no código. Hoje a run termina na rodada 3 (`LAST_ROUND` em `src/data/config.js`).

O que `docs/regras.md` já prevê:
- **Rodada 4:** inimigo com 24 de vida, jogador com 18. Pacote de 3 cartas.
- **Rodada 5 (miniboss):** 32 de vida, jogador com 20. A história prevê a Heroína da Lenda, sem cartas nem habilidade definidas.
- **Carta especial** ao vencer a rodada 3; **passiva e loja** ao vencer a 5. Nenhuma carta especial foi criada, e a loja não existe.

A decidir ou criar: os chefes da rodada 4 (as regras pedem pelo menos 3 variações, e o Silverpaw é candidato), as cartas e passivas deles, e o miniboss.

Também precisam mudar: a esteira (3 caixas fixas), `CH` e `TITULOS`, os cenários, o texto da tela final, os testes e a tabela de `docs/regras.md`. Medir a dificuldade com `npm run simular`.

## Depois

- Gerar o Lote 1 de imagens (`docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md`), usando o goblin novo como referência.
- K ainda não disse se a esteira que pediu era mesmo a das rodadas.
