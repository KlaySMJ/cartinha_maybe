# Guild for Hire: contexto e progresso

@AGENTS.md

Siga as instruções de `AGENTS.md` antes de qualquer tarefa. Este arquivo guarda o estado do projeto. Atualizado em 25/12/2026.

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

## Rodadas 4 a 7 (feito em outra máquina, juntado em 25/12)

O commit "Ajustes" foi feito sem os commits de 24/12 e os dois foram juntados num merge. A run vai até a rodada 7 (`LAST_ROUND = 7`), com loja, cartas especiais, passivas de boss, Compêndio, modo de teste (tecla D) e música. O registro dessas decisões está em `docs/plano.md`.

Escolhas feitas ao juntar:
- **Habilidade do chefe:** ficou o ícone das passivas no canto de cima, à direita, que mostra duas passivas e contadores. O botão `#hab` do remoto saiu; quando a habilidade acontece, o ícone da passiva pisca.
- **Herói:** ficou o de corpo inteiro que avança para atacar. O suor e o tremor com pouca vida foram trazidos para ele.
- **Botão de sair:** ícone de porta, também na missão, nos pacotes e na passiva. Na luta, pede confirmação. Esc abre o botão.
- **Esteira:** uma ficha por rodada, de acordo com `LAST_ROUND`.
- **Sons:** ficaram os arquivos cortados e comprimidos de 24/12.

## Correções de 25/12, depois da junção

- **Passivas de volta na luta:** a junção tinha apagado a linha do `main.js` que põe os ícones na tela. Os do chefe agora ficam abaixo dos botões de sair e som.
- **Menos texto, a pedido de K:** saiu a frase do menu, o botão agora diz só "Continuar" e saiu a frase da tela de pagamento.
- **Memória do projeto:** `docs/memoria.md`.
- **Ataque com arma, a pedido de K:** a arma não aparece mais girando na mão do herói; só ele avança.
- **Hacker reduzido, a pedido de K:** Drone de Café 1/4 (era 3/3) e Robô Aspirador 2/2 (era 2/3). Sem teste nem simulação, também a pedido dele.
- **Neutras:** agora são 10, limite pedido por K. As 7 novas têm desenho próprio (Irmão Gêmeo do Mal, Estátua Viva, Bardo de Uma Música Só, Herói Atropelado, Taverneira de Vassoura, Capa Esvoaçante, Fogueira de Descanso) e esperam ajustes dele. O `aprendido.json` do simulador ainda não as conhece: rode `npm run treinar` antes de medir. K recusou Galinha Vingativa, Chinelo Teleguiado e Dragão Vegetariano, e pediu menos cartas sem efeito.

## Depois

- Escolher os 3 inimigos da rodada 8 (ideias em andamento, nada aprovado).
- Gerar o Lote 1 de imagens (`docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md`), usando o goblin novo como referência.
- K ainda não disse se a esteira que pediu era mesmo a das rodadas.
