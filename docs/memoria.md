# Guild for Hire: memória do projeto

Leia inteiro antes de mexer em algo. Serve para qualquer IA ou pessoa que continue o jogo.
**Atualizado em 29/12/2026.** Ao fim de cada etapa, atualize este arquivo e o `CLAUDE.md`.

## O que é

Roguelike de cartas no navegador, por turnos, contra o computador. Tom de paródia, com humor brasileiro. A pasta no PC do dono é `C:\Users\Kk\Desktop\cartinha_maybe`.

São 10 rodadas planejadas e todas jogáveis (a 8 e a 9 com dois inimigos cada; falta o terceiro das duas). O boss da 10 é o Rodolf, e a run termina ao vencê-lo, na tela de conclusão. Há 3 classes: Caçador, Shinobi e Hacker.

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
- Baralho inimigo grande nas rodadas altas, para o jogador não vencer porque as cartas do inimigo acabaram. Hoje: 12, 15, 18, 21, 24, 30, 34, 38, 40 e 42 cartas nas rodadas 1 a 10. No máximo 3 cópias de cada carta.
- Toda rodada nova traz também algumas cartas que compram cartas, para os dois lados.
- A frase de piada não aparece em lugar nenhum desde 29/12 (`PIADAS = false`, em `src/ui/textos.js`). Os textos continuam guardados. Carta sem efeito fica sem texto.
- K prefere tela limpa: recusou "Combina com", as linhas Joga com, Ponto forte e Limitação, o gráfico de custos na caixa do baralho e caixas brancas em volta das medalhas.
- Cada classe tem dois baralhos iniciais. O segundo é liberado ao vencer o Silverpawn com ela (seção 2.4 de `docs/regras.md`). Carta com `inicial` sai em pacote, loja e sorteio depois do desbloqueio (K mudou em 29/12), no tipo dado por `TIPO`, em `novos.js`; carta com `novo` é recompensa: só a do quinto tipo depende do desbloqueio.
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
| 10 | Rodolf |

- Passiva nova depois das rodadas **1** e 5 (`PASSIVE_ROUNDS`). Na 5, pelo menos uma das 3 opções é de boss.
- Pacotes de 3 cartas em todas as rodadas (`PACK_SIZE`), a pedido do dono, para acompanhar os inimigos de 30 de vida.
- Loja com 3 opções sorteadas entre 7 (`src/engine/run/shop.js`) depois das rodadas 3, 5 e 9. A guilda paga 2, 3 e 4 moedas, e o que sobra fica na bolsa (`run.moedas`).
- Depois das rodadas 3, 6 e 9: carta especial.
- Sistemas da guilda, de 27/12: Quadro de Missões, notas de F a SSS, Características da Guilda, Freela, poderes heroicos alternativos, Ficha da Guilda, Balcão, Serviço do Dia e Funcionário do Mês. Regras nas seções 1.11 e 8 de `docs/regras.md`; código na seção "Código", abaixo.
- Login opcional com e-mail e senha, ligado em 30/12 (projeto `guildforhire` do Firebase): `docs/login.md`.
- 92 conquistas, contando os patamares, com prêmios só visuais.
- Compêndio no menu, com as descobertas dentro do tipo delas e o progresso de cada uma.
- **Ferramentas de teste desligadas** (`DEBUG = false`, em `src/data/config.js`). Para usar sem mudar o código, abra `index.html#teste`: voltam os botões Testar luta, loja e cartas, e as cartas inimigas no Compêndio.
- Sons, trilha e vozes das criaturas prontos. As cartas do segundo baralho, das rodadas 8 e 9 em parte e as descobertas usam vozes emprestadas ou só o carimbo.
- Cartas e números de cada inimigo: `docs/regras.md`.

## Pendências

**Esperando resposta do dono**
0. Jogar os terceiros baralhos (Fase 6, 29/12). Só depois treinar, simular e classificar, uma vez só. As leituras a confirmar estão em `CLAUDE.md`, seção "Fase 6". Primeiros números a olhar: Ninja a 0 depois de Recuar, Batedora com +2 na arma todo turno e a compra do Especialista em Cofres.
1. O Hacker inicial continua fraco (6% das runs no simulador rápido, contra 38% do Caçador e 59% do Shinobi). Tirar a vantagem do desbloqueio não resolveu: quem o fortalece é o quinto tipo, Ao Vivo (48%), e não as recompensas novas dos tipos antigos. Fortalecer o começo dele ou liberar o Ao Vivo desde a primeira run?
2. O Caçador sofre com Flautista (50%), Paladino (61%) e Lince (63%).
3. Nomes, frases, números, condições e desenhos das 31 descobertas, dos 6 poderes e das 58 conquistas progressivas são escolhas nossas.
4. A dificuldade da rodada 7 está boa? O som do iPhone foi confirmado?

**Em andamento:** terceiro inimigo das rodadas 8 e 9, e os números do Rodolf, boss final da 10. O que já foi recusado: Assassino Exibido, Necromante Carente, Monge Impaciente, Bárbaro Sensível e Druida Alérgico. O que costuma agradar é defeito que dá para ver no desenho.

**Ainda não aprovado, não faça sem perguntar**
- Boss próprio do Hacker na rodada 5. O dono quer um, mas nenhuma ideia agradou. Por enquanto o Hacker enfrenta o Silverpawn.
- Apertar as rodadas 1 a 5.
- O Dragão Credor, ideia antiga para o boss da 10, e tudo o que está em `docs/sugestoes.md`.
- O dano passar de uma luta para a outra. Hoje a vida volta cheia.

**Commit:** confira com `git status` se há algo sem commit no PC dele.

## Dificuldade medida

Vitórias (%) do simulador contra cada chefe ficam em `src/data/vitorias.js`, geradas por `npm run classificar` (260 runs por classe, 27/12). O pagamento em moedas de cada missão sai dali (a letra que aparece é a da ascensão): **rode de novo depois de mudar carta ou inimigo**. Os números antigos deste arquivo foram apagados porque eram de antes de várias mudanças.

O simulador joga pior que o dono, que diz vencer sempre com o Caçador, mas apertado. Meta: 85% na rodada 6, 83% na 7 e 80% na 8.

O `aprendido.json` guarda o treino de 26/12, mais o valor das cartas novas. Um treino completo em 27/12 (3.000 lutas por classe) fez o Caçador jogar pior (23% contra 30%) e foi descartado.

## Código

JavaScript puro em módulos, sem framework. O esbuild junta `src` em `dist`. Imagens (`dist/arte`), efeitos sonoros (`dist/efeitos.js`) e trilha (`dist/musica.js`) ficam separados e só carregam quando preciso: o jogo depende da pasta `dist` inteira. `dist/versao.json` diz ao menu se há versão nova (`src/ui/lib/versao.js`).

| Comando | O que faz |
|---|---|
| `npm install` | Só na primeira vez (Node 20 ou mais novo) |
| `npm run montar` | Gera `dist`. Obrigatório depois de editar `src` |
| `npm test` | Confere os dados, monta e testa. Em 29/12: 257 testes, todos passam |
| `npm run validar` | Confere os dados: ids repetidos ou inexistentes, efeitos sem registro, arquivos que faltam, cartas inacessíveis e traduções. Também roda dentro do `montar`, que para se houver problema |
| `npm run referencia -- 40` | Retrato do balanceamento, com sementes fixas, para comparar antes e depois de uma mudança (cerca de 4 min) |
| `npm run notas -- <commit>` | Lista como as cartas e passivas eram naquele commit, para a nota da atualização (`src/data/notas.js`) |
| `npm run simular -- 100 shinobi normal arqueira` | Mede uma luta. Classe pode ser `todas`; nível, `rapido`, `normal` ou `forte` |
| `npm run simular -- 100 hacker normal --novo` | Runs com o segundo baralho. `--novas`: baralho original com o quinto tipo. `--descobertas`, `--nivel=5` (classe A) e `--poder=entrevista` também funcionam |
| `npm run classificar` | Mede cada chefe por classe e grava as notas dos contratos (cerca de 7 min) |
| `npm run treinar` | Reaprende o valor das cartas (cerca de 5 min). Rode depois de criar ou mudar cartas |

Para jogar, abra `index.html`. O mapa das pastas está no `README.md`.

**Sistemas da guilda: onde fica cada coisa**

| Assunto | Dados | Regra | Tela |
|---|---|---|---|
| Notas e características | `src/data/contratos.js`, `vitorias.js` | `createBattle` (`battle/state.js`) e `engine/run` | `src/ui/guilda.js` |
| Quadro e bolsa | `src/data/config.js` | `quadroDe`, `chooseMission` e `contrato`, em `engine/run/index.js` | `telaQuadro` |
| Freela | `config.js` | `freelas`, em `engine/run/rewards.js` | `TELA.pacotes` |
| Descoberta | `src/data/cards/descobertas.js` | `solta`, em `engine/run/descoberta.js` | Pacotes e Compêndio |
| Oferta de carta especial | `src/data/cards/especiais.js` | `engine/run/descoberta.js` | `TELA.especial` |
| Poderes alternativos | `poderes`, em `src/data/classes` | `poderDe` | `escolhaPoder`; ícones em `src/ui/poderes.js` |
| Estatísticas e condições | `cond` da carta ou do poder | `estatistica` e `achou`, em `engine/conquistas.js` | avisos em `src/ui/conquistas.js` |
| Ficha, Funcionário e Serviço do Dia | | `engine/ficha.js` e `engine/run/dia.js` | `telaFicha`, `doMes` e `telaDia` |
| Ajustes e qualidade visual | | | `src/ui/ajustes.js` e `volumes`, em `som.js` |
| Efeito das cartas especiais | `special`, na carta | | `src/ui/especiais.js` e `destaca`, em `main.js` |

- **Descoberta nova:** carta em `descobertas.js` com `arch` (o tipo, ou `neutra`) ou dentro de `especial(...)`, e `cond`; especial nova também precisa de `AFINIDADE`, em `engine/run/descoberta.js`, desenho em `characters/descobertas.js` e, se for magia, uma linha em `USOS`, na IA.
- **Passiva nova** que faça efeito em um momento certo: chame `g.ativa('id')` nele, para contar nas conquistas e nas cartas que reagem a passivas.

**Para criar uma rodada nova**
1. Cartas em `src/data/cards/enemies/rodadaN.js` e inimigos em `src/data/enemies/rodadaN.js`. Inclua os dois no `index.js` de cada pasta.
2. Passivas em `src/data/passives/inimigos.js`. A lista de ganchos está no topo de `passives/index.js`.
3. Desenhos SVG de 120×120 em `src/ui/art/characters`, com as peças de `src/ui/art/shared.js`.
4. Cenário próprio, parado, na lista `L` de `src/ui/cenas.js` (o nome vai em `CH`, no `main.js`; objetos grandes só nos lados), e frases em `src/ui/textos.js`.
5. `LAST_ROUND` em `src/data/config.js`.
6. Testes em `tests`, depois `npm run treinar`, simulador e uma luta de verdade no navegador, também em tela de celular.
7. Atualize `docs/regras.md`, `docs/plano.md`, `docs/redesign/05_TEXTOS.md` e este arquivo.

**Cuidados aprendidos**
- Conquista e carta podem ter o mesmo id (`barril`, `fenix`). O aviso só trata como carta o que tem `descoberta`.
- O id de cada carta é único no jogo inteiro. Duas cartas com o mesmo id já causaram um erro (`rato_ficha`).
- `src/engine` não pode depender da tela. Animação nova entra em `MOSTRA`, no `main.js`.
- No iPhone, `filter` em carta deixava tudo cinza. Use uma camada por cima. O som só começa depois de um toque.
- Passiva inimiga que age desde o primeiro turno ficou forte demais na rodada 7. Por isso Feiticeira e Arqueira começam no segundo.
- Magia que compra cartas usa `ai: 'comprar'`, para o inimigo não esvaziar o próprio baralho.
- Inimigo com arma: `side.weapon` funciona dos dois lados. A IA decide o golpe em `heroStrike`. Antes de criar uma carta, confira também se o nome já existe (a Espada na Pedra do Caçador quase virou duas).
- Não edite `dist` à mão.
- No PC do dono, os arquivos usam fim de linha do Windows (CRLF), menos os de `dist`.

### Idiomas

- O português fica junto dos dados e das telas. Inglês e espanhol: `src/idiomas/en.js` e `es.js`. Cartas e passivas pelo id; o resto, pelo próprio texto em português.
- Texto novo na tela ou no motor vai dentro de `t('...')`. Valores são `{0}`; plural é `{0|carta|cartas}`.
- `src/idiomas/aplica.js` troca os textos dos dados quando a página abre. Por isso é o primeiro import do `main.js`, e trocar o idioma recarrega a página.
- Mudou um texto em português? A tradução dele perde a chave. O `npm run validar` avisa e a montagem para.

### Escolhas do jogador no meio de um efeito

- `pede` (`effects.js`) põe a escolha na fila, e `choose` (`actions.js`) a resolve. O código depois de `g.discard()` ou `g.rummage()` roda antes da escolha: o que precisa vir depois vai como opção (`compra`).
- O simulador escolhe por `acoes`, em `tools/jogador.mjs`. O inimigo resolve tudo ao acaso.

## Outros documentos

- `docs/regras.md`: regras completas, classes, cartas e inimigos.
- `docs/plano.md`: decisões, propostas e ideias.
- `docs/sugestoes.md`: ideias de 27/12, nenhuma aprovada.
- Análise de design e roadmap: documento de K em claude.ai, "Guild for Hire: análise de design e roadmap". É de lá que vieram os sistemas da guilda.
- `docs/redesign`: história do mundo, textos e direção do visual novo. O visual novo só tem poucas artes prontas; o protótipo usa os desenhos em SVG até todas existirem. `04_PROPOSTAS_NAO_APROVADAS.md` é o que o nome diz.

Se algum documento discordar do código, vale o código.

## Medição de 30/12, com o baralho que recomeça

Números e cuidados na seção "O baralho recomeça" do `CLAUDE.md`. Comandos: `npm run referencia -- 100 --semente=30000` (vitória por baralho e chefe) e `npm run passivas -- 40` (quanto cada passiva neutra ajuda).
