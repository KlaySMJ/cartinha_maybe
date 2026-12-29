# Proposta da Fase 3: português, inglês e espanhol

29/12/2026. Nada daqui está no jogo. Base: seções 7.1 e 7.2 de `melhorias q eu vi.txt`. Nenhuma regra de luta muda.

## Decisões de K

| # | Ponto | Recomendação |
|---|---|---|
| 1 | Nomes engraçados e referências brasileiras | Adaptar a piada para cada idioma, em vez de traduzir palavra por palavra (exemplos abaixo) |
| 2 | Padronização dos textos em português | Fazer antes de traduzir, só trocando palavras, sem mudar efeito (tabela abaixo) |
| 3 | Palavras desenhadas nas artes ("PEDÁGIO", "DISPENSADO", "GENÉRICA") | Ficam em português. Só o selo do contrato, com "QUITADO", muda de idioma |

## 1. Nomes

| Português | Inglês | Espanhol | O que foi feito |
|---|---|---|---|
| Goblin Estagiário | Intern Goblin | Goblin Becario | Direto |
| Adicional de Risco | Hazard Pay | Plus de Peligrosidad | Termo de trabalho de cada lugar |
| Caixote com Graveto | Box on a Stick | Caja con Palito | Direto |
| Vem Cá, Totó | Here, Boy | Ven, Firulais | Nome de cachorro comum em cada idioma |
| Quebra-Galho | Stopgap | Apaño | Expressão equivalente |
| Trago a Pessoa Amada | I'll Bring Back Your Ex | Amarres de Amor | Anúncio de vidente equivalente |
| Pé de Pano | Old Nag | Rocinante | A referência não existe fora do Brasil |

- **Ficam iguais:** nomes já em inglês ou próprios (Ping, Firewall, ISEKAI, Betty, El Code, Rodolf) e "Guild for Hire".
- **Rodolf:** continua sério nos três idiomas, sem piada.
- As traduções são minhas. Antes de publicar, alguém que fale bem cada idioma deveria ler.

## 2. Padronização em português

O que encontrei nos textos de cartas e passivas:

| Hoje | Proposta | Onde |
|---|---|---|
| "deck" e "baralho" | **baralho** | 2 passivas dizem "deck": Bainha Reforçada e Mão Dupla |
| "ganha" e "recebe" para bônus | **recebe** | A maioria (74) já usa "recebe" |
| "recupere" e "restaure" vida | **restaure**, como pede o PRD | 14 contra 1 |
| "coloque na sua mão", "coloque na mão" e "ganhe" para carta criada | **gere**, como pede o PRD | A revisar uma a uma |
| "devolva" e "volta" para a mão | **volta para a mão** | A revisar uma a uma |

Vou conferir também se cada bônus diz quando acaba. Se o texto e o efeito de uma carta não baterem, aviso você em vez de escolher.

## 3. O que será traduzido

| Grupo | Textos | Palavras |
|---|---|---|
| Nomes de cartas | 500 | 1.216 |
| Efeitos de cartas, sem repetidos | 382 | 4.144 |
| Passivas | 158 | 1.589 |
| Conquistas, títulos e prêmios | 329 | 1.642 |
| Classes, chefes, contratos, loja, palavras-chave e desbloqueios | 225 | cerca de 1.250 |
| Botões, telas, avisos e mensagens da luta | algumas centenas | a contar ao separar do código |

São perto de 10 mil palavras por idioma, fora a última linha. As piadas (500 textos) estão ocultas e ficam fora, até voltarem.

## 4. Como funciona

- **Escolha:** em Ajustes, com o nome de cada idioma no próprio idioma. Fica salva. Na primeira vez, o jogo segue o idioma do navegador; se não for nenhum dos três, usa português.
- **Português continua onde está**, junto de cada carta. Inglês e espanhol ficam em um arquivo cada, ligados pelo id da carta. Um idioma novo é só mais um arquivo.
- **Texto sem tradução** aparece em português, nunca vazio.
- **Runs salvas** continuam valendo, porque guardam ids, e não nomes.
- **Mensagens da luta:** hoje o motor escreve frases prontas em português. Ele passa a mandar o tipo da mensagem e os dados, e a tela escreve no idioma escolhido.
- **`npm run validar`** passa a acusar tradução que falta, número diferente do original (por exemplo, 3 de dano virando 2) e palavra-chave esquecida.

## 5. Ordem

Cada passo é um commit, com os testes passando.

1. Padronizar o português. Você recebe a lista do antes e depois.
2. Montar o sistema de idiomas, só com português. O jogo tem de ficar igual.
3. Inglês: cartas, passivas, telas e mensagens.
4. Espanhol, da mesma forma.
5. Conferir as telas em 1280x720 e 844x390 nos três idiomas.

## 6. Riscos

- **O código lê o texto de algumas cartas:** as recompensas procuram a palavra "arma" no efeito para saber se a carta serve a qualquer classe (`src/engine/run/rewards.js`). Trocar palavras pode mudar quais cartas saem. No passo 1, isso vira uma marca na própria carta, e um teste garante que a lista não mudou.
- **Tamanho:** o espanhol costuma ser mais comprido que o português, e a carta em 844x390 já está apertada. Um texto que não couber será reescrito, sem diminuir a letra.
- **Palavras-chave:** "Investida" e as outras são usadas nas regras com o nome em português. O nome interno não muda; só o que aparece na tela.
