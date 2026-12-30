# Dificuldade da Ascensão

29/12/2026. Item 3 da Fase 5. **Aplicado a pedido de K**, com uma troca: A+ vale nas rodadas 3, 5 e 8, e não 3, 5 e 7, para aliviar a rodada 7.

## Como ficou no jogo

Lutas vencidas (%), 90 runs por contrato, margem de cerca de 1,5 ponto por degrau.

| Contrato | F | E | D | C | B | A | A+ | S | S+ | SS | SSS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Antes | 87 | 87 | 82 | 78 | 77 | 77 | 76 | 76 | 75 | 69 | 69 |
| Agora | 87 | 87 | 82 | 78 | 78 | 77 | 75 | 71 | 68 | 67 | 65 |

Na rodada 7, de A+ em diante, as vitórias ficam entre 40% e 49% (seriam cerca de 30% com a sugestão original). Em SSS: Caçador original 48% e novo 65%, Shinobi 61% e 67%, Hacker 76% e 74%.

O resto deste documento é a proposta como foi apresentada.

## Escada proposta

Mudança nas lutas vencidas em relação ao contrato anterior, em pontos. Margem de cerca de 1,5.

| Contrato | Hoje | Efeito | Sugestão | Efeito |
|---|---|---|---|---|
| E | Chefes com +3 de vida | 0 (pesa só no começo da run) | Igual | 0 |
| D | Um pacote vem fechado | -4,6 | Igual | -4,6 |
| C | Chefe com 1 carta a mais | -4,0 | Igual | -4,0 |
| B | Loja com 2 opções | -1,4 | Também paga 1 moeda a menos | -1,9 |
| A | Bis chama três Fãs | +0,1 | O chefe das rodadas 5 e 7 começa com uma criatura | -1,8 |
| A+ | 1 carta a menos nas rodadas 4 e 8 | -0,8 | Nas rodadas 3, 5 e 7 | -0,8 |
| S | 2 de vida a menos | -0,2 | 3 de vida a menos | -2,6 |
| S+ | Primeira passiva com 2 opções | -1,3 | As duas ofertas de passiva perdem uma opção | -2,9 |
| SS | Chefe começa com uma criatura, da rodada 6 em diante | -5,9 | Igual | -1,3 |
| SSS | Rodolf com +10 de vida | 0 | 1 carta a menos em todas as lutas | -4,3 |

Lutas vencidas em F e SSS: 87% e 69% hoje; 87% e 63% na sugestão.

## Por classe e baralho (lutas vencidas, F, SSS hoje e SSS sugerido)

| Baralho | F | SSS hoje | SSS sugerido |
|---|---|---|---|
| Caçador original | 84 | 55 | 45 |
| Caçador novo | 86 | 75 | 64 |
| Shinobi original | 86 | 67 | 57 |
| Shinobi novo | 87 | 69 | 65 |
| Hacker original | 89 | 75 | 73 |
| Hacker novo | 89 | 72 | 72 |

## Riscos

- **Rodada 7:** A e A+ caem juntos nela. As vitórias ali vão de 60% para perto de 30% de A+ em diante.
- **Caçador original** é o que mais sofre no topo.

## Testado e descartado

- Habilidade dos chefes um turno antes: nenhum efeito.
- Rodolf com +20 de vida: não muda SSS.
- Criatura inicial nas rodadas 5 e 8, em vez de 5 e 7: A fica sem efeito.

## Como foi medido

- 15 sementes por classe, baralho e contrato, sempre as mesmas: 90 runs por contrato, nível rápido, com quem perde seguindo em frente. Sem Quadro de Missões: o chefe é sorteado.
- Cada regra também foi medida sozinha, em 1.152 lutas repetidas com e sem ela.
- O pacote fechado foi medido no pior caso: o jogador simulado nunca o escolhe.
- O simulador joga pior que K, e o treino dele é anterior aos últimos ajustes. Vale a comparação entre contratos, não o número absoluto.
- Se aprovado: mudar `contratos.js`, a luta, a loja e as passivas, os textos nos três idiomas, `docs/regras.md` e os pesos do pagamento.
