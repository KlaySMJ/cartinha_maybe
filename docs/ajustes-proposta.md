# Subplano: ajustes pontuais

29/12/2026. **As seis etapas estão no jogo desde 29/12**, sem commit e sem medir no simulador, que K deixou para depois. Pedido de K. Baseado na leitura do código: os efeitos das cartas especiais não foram vistos em movimento, porque os testes são de K.

## Decisões de K

| # | Ponto | Decisão (1 a 4 aprovados por K em 29/12) |
|---|---|---|
| 1 | Ataque do Shinobi: a correção vale também para o Hacker? | Sim, os dois usam a mesma regra |
| 2 | Baralho na luta: mostrar a ordem de compra? O seu PRD (17b) pedia o contrário | Mostrar, como você pediu agora |
| 3 | Ver também o descarte do chefe? | Sim, você já viu essas cartas. O baralho dele continua escondido |
| 4 | Magias de campo: a regra vale para os chefes também? | Sim, a mesma dos dois lados |
| 5 | Veneno no chefe | **Decidido por K (29/12): 1 de dano por turno.** Detalhes na seção 4 |
| 6 | Ímpeto no lugar do Esquivo | **Decidido por K (29/12): em tudo, chefes inclusive**, com Capanga 3/3 e Avestruz 2/2 |

## Ordem

| Etapa | O quê | Muda regra? | Situação |
|---|---|---|---|
| 1 | Ataque do Shinobi | Não | Feito |
| 2 | Ver baralho e descarte | Não | Feito |
| 3 | Magias de campo | Sim, pedida por K | Feito |
| 4 | Veneno no chefe | Sim, decidida por K | Feito |
| 5 | Efeitos das cartas especiais | Não | Feito |
| 6 | Ímpeto no lugar do Esquivo | Sim, decidida por K | Feito |

Tudo respondido por K, que deu o sinal em 29/12. No mesmo dia ele pediu mais uma regra: carta que embaralha algo no baralho embaralha o baralho inteiro. O motor já fazia isso; agora há um teste.

A etapa 3 vem antes do terceiro baralho (Fase 6), que traz magias de campo novas.

---

## 1. Ataque do Shinobi

**Causa:** o herói fica cortado na cintura, mas uma regra do CSS tira o corte durante o ataque. Foi escolha nossa em 26/12, não falha do desenho.

**Correção:** apagar essa regra (`#eu.avanca`, em `jogo.css`). Ele ataca do jeito que aparece parado. O Caçador não muda: ele já aparece inteiro.

**Para K olhar:** a linha do corte vai ficar visível durante o salto. Se incomodar, a saída é encurtar o salto, para ele atacar sem sair de trás da tábua.

## 2. Ver o baralho e o descarte

- Clicar na pilha do baralho abre as cartas **na ordem de compra**, numeradas. A próxima vem destacada.
- Clicar no descarte abre as cartas dele, da mais recente para a mais antiga.
- Usa a mesma janela de "Ver baralho", que já existe fora da luta. Funciona também no turno do chefe.
- **Só abre depois da troca inicial.** A troca tira as cartas do topo do baralho: com a ordem à vista, daria para saber o que viria antes de trocar.
- Se algo embaralhar o baralho, a lista mostra a ordem nova.

**Efeito no jogo:** saber a ordem ajuda o jogador. O poder Entrevista em Grupo perde a surpresa, mas continua útil, porque escolhe a carta.

## 3. Magias de campo

**Hoje:** cada lado mantém uma, e a nova apaga a anterior.

**Regra nova:**
- Diferentes ficam juntas em campo, e todas funcionam.
- Igual soma os turnos na que já está em campo. O efeito não dobra. Exemplo: Fogueira com 2 turnos + outra Fogueira (3) = 5 turnos, ainda com 2 de vida por turno.
- Cada uma conta os próprios turnos.
- Bônus de campos diferentes somam.

**Caso especial, aprovado por K:** o Caixote com Graveto não tem turnos, então o segundo soma uma captura.

**Chefes que mudam:**

| Chefe | O que passa a acontecer |
|---|---|
| Vampiro | Hotel e Resort juntos |
| Arqueira | Competição de Tiro e Óculos de Grau juntos |
| Nuvem de Esporos, Mexer o Esqueleto, Alarme! e outros com cópias | Duram mais. Hoje o chefe só joga um campo quando não tem nenhum |

**O que mexe no código:** `side.field` vira uma lista no motor, na IA, no simulador e nos testes. Os ícones viram uma fileira ao lado do herói e do chefe. Luta salva com a versão antiga precisa ser convertida ao abrir.

**Risco de equilíbrio:** Mineração Escondida, Firewall e Newsletter no mesmo Hacker; Bigorna com Caixa de Kunais no Shinobi. Medir depois de pronto.

## 4. Veneno no chefe

**Decisão de K (29/12):** o Veneno pega no chefe e causa **1 de dano por turno**. Nas criaturas nada muda: o dano é igual ao Veneno, que cai 1 por turno.

**Como fica:** no fim do seu turno, o chefe sofre 1 e o Veneno dele cai 1. Vários venenos se somam em duração, não em dano. O Wasabi (Veneno 3) causa 3 no chefe, em 3 turnos; numa criatura, causa 6.

**Detalhes aprovados por K (29/12):**
- Wasabi, Molho Vencido e as armas de Veneno passam a servir contra o chefe.
- Veneno em alvo aleatório vai no chefe só quando não há criatura.
- Cartas que envenenam "todas as criaturas inimigas" **pegam também no chefe** (mudança de K). O texto delas passa a dizer "todos os inimigos", nos três idiomas.
- Dose Dupla só funciona em criatura.
- Conta como dano normal: pega no barril da Cobra e no escudo do Paladino. Magia não envenena o Rodolf enquanto ele está imune. O Veneno some quando ele vira javali.

Os nomes acima são os atuais. A planilha de 28/12 (`docs/ajustes-planilha-2812.md`) muda vários deles e alguns efeitos de Veneno.

## 5. Cartas especiais

São 30 efeitos, todos em `src/ui/especiais.js`. Três problemas aparecem em quase todos:

1. **O efeito só toca na entrada.** O momento que define a carta passa em branco: a Fênix voltando, os Substitutos saindo do Cavalo, a Hidra se dividindo.
2. **Som emprestado.** Todos usam sons que já existiam. Lich, Lua de Sangue e Espada na Pedra tocam o som de petrificar; Nave-Mãe e Bola de Cristal, o da Feiticeira.
3. **O que dura não deixa marca.** Modo Deus vale até o turno seguinte, mas a bolha some em 1 segundo. A dívida do Cheat de Mana não aparece em lugar nenhum da tela.

**Para ver:** `index.html#teste`, menu, Testar cartas novas (C). **Para aprovar:** `docs/Cartas especiais para aprovar.xlsx`, com as mesmas ideias desta seção e, na segunda aba, os detalhes das outras etapas.

### Respostas de K (29/12, na planilha)

**Regras gerais:**
1. **Feixe de luz** (`coluna`, em `main.js`): sai do jogo. Nenhuma criatura fica com ele: cada uma tem só a animação própria (decisão de K, 29/12). O cone de luz da Nave-Mãe continua, porque é da animação dela.
2. **Ordem:** o efeito vem antes, e a carta aparece depois. K pediu na Hidra, na Nave-Mãe, na Raposa, no T. Rex e em todas as armas. Leitura nossa: vale para as outras criaturas especiais também.
3. **Magias de campo:** hoje a carta voa para o ícone e o efeito voa de novo. Fica uma vez só, em todas elas.

| Carta | K | Como fica |
|---|---|---|
| Fênix Teimosa | Mudar | Só fogo, sem feixe. Leitura nossa: a volta em cinza e chama continua |
| Cavalo de Troia | Sim | Ao morrer, a madeira racha e os Substitutos saltam para as colunas |
| Hidra de Estimação | Mudar | Sem feixe. As cabeças aparecem antes dela, e também quando ela se divide em duas Hidras 2/2 |
| Modo Deus | Sim | A auréola fica no herói até acabar, e o golpe bate na bolha |
| Cheat de Mana | Sim | Mais um aviso no contador de mana: "-2 no próximo turno" |
| Motosserra Cerimonial | Mudar | A animação vem antes de ela aparecer como arma. Leitura nossa: a serra a cada golpe continua |
| Satélite em Queda | Sim | Estilhaços voam até as outras criaturas, que sofrem 2 |
| Nave-Mãe | Mudar | A nave aparece antes da carta. Leitura nossa: a luz a cada magia continua |
| Super Computador (hoje Robô Gigante de Sucata) | Mudar | Sem feixe. Telas acendem, cabos se conectam e o computador liga |
| Raposa de Nove Caudas | Mudar | Sem feixe, e o fogo vem antes dela. Leitura nossa: três chamas ainda vão para a Fumaça |
| Lua de Sangue | Mudar | A animação está boa; só tirar a ida repetida ao ícone (regra 3) |
| Lich Colecionador | Mudar | Sem feixe. Leitura nossa: a alma que vai até ele continua |
| Chuva de Shurikens | Sim | A última acerta a arma, que recebe +1 |
| Tartaruga Centenária | Mudar | Sem feixe. Uma cerejeira no lugar dos cascos |
| Espada que Fala | Sim | Um balão curto a cada golpe |
| Gato no Teclado | Mudar | Notas musicais, como no vídeo famoso do gato tocando teclado. Sem copiar a música do vídeo |
| IA Apaixonada | Sim | Um coração acompanha cada magia com +1 de dano |
| Revoada | Sim | Três pombos pousam nas colunas e viram as criaturas |
| Bola de Cristal | Sim | O ícone do campo pisca a cada compra |
| Dublê de Risco | Mudar | Sem feixe. Leitura nossa: o herói também se prepara |
| Voltar no Tempo | Sim | As criaturas voltam para a mão enquanto o ponteiro gira |
| Dragão de Bolso | Mudar | Sem feixe; o resto fica |
| T. Rex de Coleira | Mudar | Sem feixe. As pisadas vêm antes de ele entrar |
| Espada na Pedra | Mudar | Sem animação especial. O teste que cobra um efeito por especial precisa aceitar essa exceção |
| Botão Vermelho, Lâmina Laser, Dragão de Origami, Formatar o Reino | Sim | Ficam como estão (a Lâmina e o Dragão seguem as regras 1 e 2) |
| Replay | Mudar | O Shinobi fica parado; só a imagem rebobina |
| Churrasco da Firma (futura Confra) | Não mexer | A animação fica como está (resposta de K no chat). A troca de nome para Confra é da planilha de 28/12 |

**Segunda aba da planilha (10 detalhes das outras etapas):** respondida por K em 29/12. Nove aprovados e uma mudança: o Veneno em "todas as criaturas" pega também no chefe (seção 4).

**Sons:** um para a entrada de todas (já está em `docs/fase-4-proposta.md`) e, depois, um próprio para cada carta do primeiro grupo.

**Cuidado:** efeito que repete a cada golpe ou magia precisa durar menos de meio segundo, para não travar o ritmo.

## 6. Ímpeto

**Decisão de K (29/12):** a Investida fica como está. **Tudo que hoje é Esquivo vira Ímpeto**, e a palavra Esquivo sai do jogo.

> **Ímpeto:** pode atacar no turno em que entra, e pode atacar o herói mesmo com criaturas inimigas em campo.

Motivo: essas criaturas têm pouca vida e morrem antes de bater. Continuam como hoje a espera de um turno das criaturas comuns e o jogador começando a luta.

### O que muda

| Grupo | Cartas |
|---|---|
| Suas criaturas | Entregadora Fantasma, Ninja de Aplicativo, Carteiro Veloz, Gato das Sombras, Sombra de Aluguel, Dragão de Bolso, Dragão de Origami e os Pombos da Revoada |
| Já tinham as duas palavras | Motoboy Dimensional, Avestruz de Montaria e Morcego de Sunga (Vampiro): só o texto muda |
| Dão a palavra | Asa de Papelão e Atalho Duvidoso: a criatura que recebe já pode atacar, e o chefe também |
| Arma | Adaga Discreta: só o texto muda |
| Citam a palavra | Bandeirada, Frete Expresso, Loba Alfa e a condição do Motoboy: passam a dizer "Investida ou Ímpeto", ou só "Ímpeto" |
| Chefes | Goblin Ladrão, Corvo, Filhote do Alfa, Sonda Curiosa, Coruja Vira-Casaca, Falcão-Guia, Fadinha Grudenta, Arbusto que Anda, Morcego em Pé e Papagaio Resumidor |

O Hacker não tem nenhuma carta com Esquivo, então só sente o lado dos chefes.

### Pontos de atenção, para medir e jogar

| Carta | O que passa a acontecer |
|---|---|
| Filhote do Alfa (rodada 3, 3 cópias) | Por 1 de mana, 2 de dano no herói e 1 em uma criatura, na hora |
| Goblin Ladrão (rodada 2, 3 cópias) | Por 2 de mana, 2 de dano no herói na hora |
| Revoada (3 de mana) | 3 de dano na hora, 6 com Bandeirada ou Frete Expresso |
| Atalho Duvidoso (1 de mana) | Qualquer criatura recém-jogada bate no chefe, e ainda compra 1 carta |
| Asa de Papelão (2 de mana) | O mesmo, com +1/+1 que fica |

### Ajustes de cartas, aprovados por K (29/12)

| Carta | Motivo | Fica |
|---|---|---|
| Capanga Apressado (3 de mana, 3/2, Investida) | O Ninja de Aplicativo tem o mesmo custo e os mesmos números, com uma palavra melhor | 3/3 |
| Avestruz de Montaria (3 de mana, 2/1) | O Ninja passa a ser melhor em tudo | 2/2 |

### O que mexe no código

- Regra: `canAttack` e `attackTargets`, em `queries.js`, e o alvo da arma, em `weapons.js`.
- IA: jogar as criaturas com Ímpeto antes de atacar, como já faz com as de Investida, e o uso da Bandeirada.
- Conquista de dano com criaturas ligeiras, simulador e catálogo de palavras (`keywords.js`) com ícone.
- Textos nos três idiomas. Nomes sugeridos: Ímpeto, Momentum (inglês) e Ímpetu (espanhol).
- "Como jogar", dicas do Slime e dos Goblins, `docs/regras.md` e testes.
- Medir com `npm run referencia` antes e depois, com as mesmas sementes.

## Fim de cada etapa

1. Testes automáticos novos e `npm test`.
2. Textos em português, inglês e espanhol, `docs/regras.md` e `CLAUDE.md`.
3. K joga. **Falta.**
4. **Falta.** Simulador só nas etapas 3, 4 e 6, comparando antes e depois com os mesmos sorteios.
