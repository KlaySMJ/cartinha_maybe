# Guild for Hire: memória do projeto

Leia inteiro antes de mexer em algo. Serve para qualquer IA ou pessoa que continue o jogo.
**Atualizado em 25/12/2026.** Ao fim de cada etapa, atualize este arquivo e o `CLAUDE.md`.

## O que é

Roguelike de cartas no navegador, por turnos, contra o computador. Tom de paródia, com humor brasileiro. A pasta no PC do dono é `C:\Users\Kk\Desktop\cartinha_maybe`.

São 10 rodadas planejadas e **9 prontas** (a 8 e a 9 com dois inimigos cada; falta o terceiro das duas). A 10 tem um boss provisório, só com cartas que já existem, e a run termina ao vencê-lo, na tela de conclusão. Há 3 classes: Caçador, Shinobi e Hacker.

## Como trabalhar com o dono

- Responda em português, curto e simples. Ele costuma ler pelo celular.
- Vá **aos poucos**. Primeiro proponha a ideia, espere a aprovação e só depois faça cartas, desenhos e código.
- Ele recusa ideias sem dó. "Faça outras" quer dizer ideias novas, e não as mesmas ajustadas.
- Se ele disser que quer só conversar ou só ver, não programe nem corrija.
- O teste dele vale mais que o simulador. Não rode centenas de lutas sem necessidade.
- Faça commit só quando ele pedir. Não publique nem compartilhe o jogo por conta própria.
- Diga com clareza o que não foi testado.

## Regras de criação

- **O mundo e os inimigos são de fantasia medieval.** Só os heróis e os aliados vêm de fora (mundo moderno). Paródias são bem-vindas nos bosses.
- **Receita de inimigo:** uma classe ou criatura de RPG com um defeito bem humano. Exemplos aprovados: Paladino Vaidoso, Arqueira Míope, Medusa de Ressaca.
- Evite: fábulas e contos de fadas, piada só de trabalho ou escritório, personagem genérico. Não precisa ser animal.
- A passiva precisa nascer da piada do personagem e fazer sentido sozinha.
- Da rodada 6 em diante, todo inimigo tem **2 passivas**. Da 7 em diante, elas são **agressivas**.
- Baralho inimigo grande nas rodadas altas, para o jogador não vencer porque as cartas do inimigo acabaram. Hoje: 12, 15, 18, 21, 24, 30, 34, 38 e 40 cartas nas rodadas 1 a 9. No máximo 3 cópias de cada carta.
- Toda rodada nova traz também algumas cartas que compram cartas, para os dois lados.
- A frase de piada só aparece no Compêndio, na carta ampliada. Fora dele, carta sem efeito fica sem texto.
- Cada classe tem dois baralhos iniciais. O segundo é liberado ao vencer o Silverpawn com ela (seção 2.4 de `docs/regras.md`). Carta com `inicial` nunca entra em pacote ou loja; carta com `novo` só depois do desbloqueio.
- Carta nova do jogador precisa ter efeito. O dono acha que já há cartas demais só com ataque e vida.
- Passiva do jogador que funciona em todo turno costuma ficar forte demais. Prefira "uma vez por luta" ou "a cada 2 turnos".

## O que já está no jogo

| Rodada | Inimigos |
|---|---|
| 1 | Rei dos Ratos, Lobo Solitário, Slime de Esgoto |
| 2 | Bando de Goblins, Esqueletos do Cemitério, Cogumelo Tóxico |
| 3 | Bruxa do Brejo, Troll da Ponte, Alfa da Matilha |
| 4 | Mímico, Disco Voador, Vampiro de Praia |
| 5 (miniboss) | Silverpawn, urso roqueiro com pata de metal |
| 6 | Medusa de Ressaca, Flautista Desafinado, Cavaleiro sem Cabeça (estressado) |
| 7 | Paladino Vaidoso, Feiticeira Indecisa, Arqueira Míope |
| 8 | Lince, Cobra no Barril |
| 9 | Centauro ao Contrário, Guerreira Blá-Blá-Blá |
| 10 | Boss Provisório, até o definitivo ser escolhido |

- Depois das rodadas 2 e 5: passiva nova. Na 5, pelo menos uma das 3 opções é de boss, 
- Pacotes de 3 cartas em todas as rodadas (`PACK_SIZE`), a pedido do dono, para acompanhar os inimigos de 30 de vida.
- Loja com 3 opções sorteadas entre 7 (`src/engine/run/shop.js`): 2 moedas depois da rodada 3, 3 depois da 5 e 4 depois da 9. A da 9 já aparece, a pedido do dono, e depois dela vem o boss da rodada 10.
- Depois das rodadas 3, 6 e 9: carta especial.
- Compêndio de cartas no menu. A aba das inimigas só aparece com `DEBUG` ligado.
- Botão "Testar luta" no menu, também só com `DEBUG`. **Desligar em `src/data/config.js` na versão final.**
- Sons de efeito e trilha prontos. As vozes das criaturas já têm código, mas **faltam os arquivos de som** (`src/ui/sons/LEIA.md`).
- Cartas e números de cada inimigo: `docs/regras.md`.

## Pendências

**Esperando resposta do dono**
1. Incluir as criaturas das rodadas 6 e 7 na lista de vozes (`src/ui/invocacoes.js`)?
2. A dificuldade da rodada 7 está boa?
3. No iPhone, o som funciona e a carta jogável parou de ficar cinza? As duas correções foram feitas, mas ele não confirmou.
4. A Medusa está fácil para o Caçador (93% no simulador)?

**Em andamento:** escolher os 3 inimigos da rodada 8. O dono recusou as duas primeiras levas (Assassino Exibido, Necromante Carente, Monge Impaciente, Bárbaro Sensível, Druida Alérgico) e não escolheu ninguém da segunda (Hidra em Discussão, Minotauro Perdido, Carrasco que Desmaia com Sangue, Ladina Cleptomaníaca, Múmia Desenrolando). Depois pediu listas grandes, só com a piada. O que costuma agradar é defeito que dá para ver no desenho.

**Ainda não aprovado, não faça sem perguntar**
- Boss próprio do Hacker na rodada 5. O dono quer um, mas nenhuma ideia agradou. Por enquanto o Hacker enfrenta o Silverpawn.
- Apertar as rodadas 1 a 5.
- Inimigos das rodadas 8 e 9 e o boss da 10 (o Dragão Credor é a ideia antiga).
- O dano passar de uma luta para a outra. Hoje a vida volta cheia.

**Commit:** confira com `git status` se há algo sem commit no PC dele.

## Dificuldade medida

Vitórias do simulador em 100 lutas por classe, para quem chega à rodada:

| Inimigo | Caçador | Shinobi | Hacker |
|---|---|---|---|
| Medusa | 93% | 58% | 81% |
| Flautista | 92% | 88% | 85% |
| Cavaleiro | 87% | 92% | 90% |
| Paladino | 72% | 60% | 84% |
| Feiticeira | 66% | 82% | 87% |
| Arqueira | 63% | 70% | 85% |

A tabela é de antes de o Hacker perder força em 25/12 (Drone de Café 2/3 e Robô Aspirador 2/2) e das neutras novas. Depois disso, runs completas em 1.000 por classe: Hacker 43%, Caçador 33%, Shinobi 33%.

Meta: 85% na rodada 6, 83% na 7 e 80% na 8. Estes números valem no lugar dos mais antigos de `docs/plano.md`. O simulador joga pior que o dono, que diz vencer sempre com o Caçador, mas apertado.

## Código

JavaScript puro em módulos, sem framework. O esbuild junta `src` em `dist`. Imagens (`dist/arte`) e trilha (`dist/musica.js`) ficam separadas e só carregam quando preciso: o jogo depende da pasta `dist` inteira.

| Comando | O que faz |
|---|---|
| `npm install` | Só na primeira vez (Node 20 ou mais novo) |
| `npm run montar` | Gera `dist`. Obrigatório depois de editar `src` |
| `npm test` | Monta e testa. Em 25/12: 79 testes, todos passam |
| `npm run simular -- 100 shinobi normal arqueira` | Mede uma luta. Classe pode ser `todas`; nível, `rapido`, `normal` ou `forte` |
| `npm run simular -- 100 hacker normal --novo` | Runs com o baralho novo. `--novas`: baralho original com as recompensas novas |
| `npm run treinar` | Reaprende o valor das cartas (cerca de 5 min). Rode depois de criar ou mudar cartas |

Para jogar, abra `index.html`. O mapa das pastas está no `README.md`.

**Para criar uma rodada nova**
1. Cartas em `src/data/cards/enemies/rodadaN.js` e inimigos em `src/data/enemies/rodadaN.js`. Inclua os dois no `index.js` de cada pasta.
2. Passivas em `src/data/passives/inimigos.js`. A lista de ganchos está no topo de `passives/index.js`.
3. Desenhos SVG de 120×120 em `src/ui/art/characters`, com as peças de `src/ui/art/shared.js`.
4. Cenário próprio, parado, na lista `L` de `src/ui/cenas.js` (o nome vai em `CH`, no `main.js`; objetos grandes só nos lados), e frases em `src/ui/textos.js`.
5. `LAST_ROUND` em `src/data/config.js`.
6. Testes em `tests`, depois `npm run treinar`, simulador e uma luta de verdade no navegador, também em tela de celular.
7. Atualize `docs/regras.md`, `docs/plano.md`, `docs/redesign/05_TEXTOS.md` e este arquivo.

**Cuidados aprendidos**
- O id de cada carta é único no jogo inteiro. Duas cartas com o mesmo id já causaram um erro (`rato_ficha`).
- `src/engine` não pode depender da tela. Animação nova entra em `MOSTRA`, no `main.js`.
- No iPhone, `filter` em carta deixava tudo cinza. Use uma camada por cima. O som só começa depois de um toque.
- Passiva inimiga que age desde o primeiro turno ficou forte demais na rodada 7. Por isso Feiticeira e Arqueira começam no segundo.
- Magia que compra cartas usa `ai: 'comprar'`, para o inimigo não esvaziar o próprio baralho.
- Inimigo com arma: `side.weapon` funciona dos dois lados. A IA decide o golpe em `heroStrike`. Antes de criar uma carta, confira também se o nome já existe (a Espada na Pedra do Caçador quase virou duas).
- Não edite `dist` à mão.
- No PC do dono, os arquivos usam fim de linha do Windows (CRLF), menos os de `dist`.

## Outros documentos

- `docs/regras.md`: regras completas, classes, cartas e inimigos.
- `docs/plano.md`: decisões, propostas e ideias.
- `docs/redesign`: história do mundo, textos e direção do visual novo. O visual novo só tem poucas artes prontas; o protótipo usa os desenhos em SVG até todas existirem. `04_PROPOSTAS_NAO_APROVADAS.md` é o que o nome diz.

Se algum documento discordar do código, vale o código.
