# Medição de dificuldade de 01/01/2027

Treino refeito (`npm run treinar`, 12.000 lutas) e `npm run classificar` (240 runs por classe, contrato F, nível rápido, quem perde continua).

**A tabela nova não está no jogo.** `src/data/vitorias.js` segue a de 30/12, porque a nova muda as moedas aprovadas por K: Feiticeira passaria de 3 para 2 ao todo, e Medusa, Paladino e Arqueira, de 2 para 1. K decide.

- Runs sem nenhuma derrota: Caçador 75%, Shinobi 47%, Hacker 63%, E-Ghoul 63%.
- Margem: uns 8 pontos por classe e chefe, 4 na média. O "antes" usa o treino antigo: a alta mistura as cartas reforçadas em 30/12 e o simulador jogando melhor.

Vitórias (%) por chefe, na ordem Caçador/Shinobi/Hacker/E-Ghoul; depois, a média. "paga" é o que se soma à moeda da rodada, antes e depois.

```
1 ratos       99/99/99/99   -> 99/99/99/99   99.0 -> 99.0 paga 0 0 
1 lobo        99/99/99/99   -> 99/99/99/99   99.0 -> 99.0 paga 0 0 
1 slime       99/99/98/99   -> 99/99/99/99   98.8 -> 99.0 paga 0 0 
2 goblins     99/99/99/99   -> 99/99/99/99   99.0 -> 99.0 paga 0 0 
2 esqueletos  98/99/93/98   -> 99/99/99/98   97.0 -> 98.8 paga 0 0 
2 cogumelo    99/99/93/99   -> 99/99/99/96   97.5 -> 98.3 paga 0 0 
3 bruxa       92/99/96/96   -> 99/97/97/99   95.8 -> 98.0 paga 0 0 
3 troll       99/99/99/99   -> 99/99/99/99   99.0 -> 99.0 paga 0 0 
3 alfa        95/97/97/91   -> 98/99/97/92   95.0 -> 96.5 paga 0 0 
4 mimico      97/97/94/99   -> 99/99/99/99   96.8 -> 99.0 paga 0 0 
4 disco       99/96/95/93   -> 93/96/97/93   95.8 -> 94.8 paga 0 0 
4 vampiro     96/96/89/95   -> 98/97/93/96   94.0 -> 96.0 paga 0 0 
5 silverpawn  90/93/94/98   -> 97/91/97/98   93.8 -> 95.8 paga 0 0 
6 medusa      79/76/91/90   -> 95/76/98/94   84.0 -> 90.8 paga 1 0 ***
6 flautista   89/94/91/88   -> 92/94/95/97   90.5 -> 94.5 paga 0 0 
6 semcabeca   97/97/97/94   -> 99/95/95/96   96.3 -> 96.3 paga 0 0 
7 paladino    82/89/87/78   -> 95/86/97/87   84.0 -> 91.3 paga 1 0 ***
7 feiticeira  65/87/78/62   -> 85/92/91/74   73.0 -> 85.5 paga 2 1 ***
7 arqueira    86/95/92/88   -> 94/98/89/91   90.3 -> 93.0 paga 1 0 ***
8 lince       92/95/90/93   -> 94/90/96/95   92.5 -> 93.8 paga 0 0 
8 cobra       98/98/95/93   -> 98/94/97/94   96.0 -> 95.8 paga 0 0 
9 contrario   98/94/93/98   -> 99/95/99/99   95.8 -> 98.0 paga 0 0 
9 blabla      93/82/95/98   -> 99/82/97/99   92.0 -> 94.3 paga 0 0 
10 rodolf      81/67/65/83   -> 90/65/76/84   74.0 -> 78.8 paga 2 2 
```
