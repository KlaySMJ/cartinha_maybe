# Relatório das Fases 0 e 1

29/12/2026, ramo `prd-fases-0-1`, a partir do commit `9f8448a`. Pedido: `melhorias q eu vi.txt`.

# Fase 0

## 1. Diagnóstico inicial

- As 25 falhas do PRD existem no commit `908be79` (196 testes passam, 25 falham). O commit seguinte, `9f8448a`, já as resolvia: 221 de 221.
- Mesmo com tudo passando, a revisão achou erros que nenhum teste cobria (abaixo).

## 2 a 4. Problemas, causas e correções

| Problema | Causa | Correção |
|---|---|---|
| 25 testes com erro `extraHp` | O Rodolf citava passivas que não tinham ido para o commit | Já resolvido em `9f8448a`. Agora a montagem para e diz qual id falta |
| Erro sem explicação para id inexistente | `createBattle` usava o dado sem conferir | O erro diz o tipo e o id: carta, passiva, inimigo ou classe |
| Carrasco do Rei curava 4 em vez de 2 | `onKill` era chamado duas vezes | Uma chamada só, com teste |
| Salvamento quebrado se perdia sem aviso | O texto inválido era tratado como vazio | Uma cópia fica em `<chave>.copia` |
| Run salva com carta ou passiva que saiu do jogo podia travar | Nada conferia os ids ao carregar | `consertaRun` conserta e mantém o resto |

## 5. Arquivos modificados

- **Motor:** `src/engine/battle/*`, `src/engine/ai/index.js`, `src/engine/run/index.js`, `src/engine/conquistas.js`.
- **Dados:** `src/data/cards/{neutras,fichas,helpers}.js`, `src/data/passives/inimigos.js`.
- **Tela:** `src/ui/main.js`, `src/ui/conquistas.js`, `src/ui/battle/selection.js`, `src/ui/lib/storage.js`, `src/styles/jogo.css`.
- **Ferramentas:** `tools/validar.mjs` e `tools/referencia.mjs` (novos), `tools/montar.mjs`, `tools/jogador.mjs`, `package.json`.

## 6 e 7. Testes

| Momento | Passam | Falham |
|---|---|---|
| `908be79` (o estado que o PRD descreve) | 196 | 25 |
| `9f8448a` (antes deste trabalho) | 221 | 0 |
| Agora | 236 | 0 |

Novo arquivo: `tests/fase01.test.js`. Testes antigos mudaram só onde a regra mudou (Poção com alvo, equipamentos que somam). Nenhum foi apagado ou desligado.

## 8. Compilação

`npm run montar` funciona no Windows e agora confere os dados antes: 500 cartas, 79 passivas, 24 inimigos e 92 conquistas, sem problemas. **Não foi testada no Linux**: não há Linux aqui.

## 9. Testes no navegador

Chromium, 1280x720, e uma luta em 844x390. Nenhum erro no console.

- **Conferido:** menu, Compêndio, luta, selos de equipamento, carta em foco, inspeção, Poção no herói, Substituto, compra com o verso equipado, carta gerada, volta do descarte, embaralhamento e carta do inimigo saindo virada.
- **Achado e corrigido aqui:** na compra, a curva da animação era tão rápida que o verso quase não aparecia; a carta em viagem passava por baixo da mão.
- **Só com teste automático, sem ver na tela:** Poção em criatura, cópia, captura, escolha e carta que volta do campo.
- **Não testado:** Firefox, Safari e celular de verdade.

## 10. Referência de balanceamento

`npm run referencia -- 40`: 40 runs por baralho, nível rápido, classe F. A margem é de uns 12 pontos nas runs e de uns 4 nas lutas.

| Baralho | Runs vencidas, antes → depois | Lutas vencidas, antes → depois |
|---|---|---|
| Caçador original | 3% → 5% | 81% → 81% |
| Caçador novo | 10% → 3% | 84% → 82% |
| Shinobi original | 18% → 13% | 85% → 86% |
| Shinobi novo | 3% → 10% | 85% → 86% |
| Hacker original | 25% → 20% | 88% → 88% |
| Hacker novo | 30% → 20% | 89% → 88% |

- As Fases 0 e 1 não mudaram a dificuldade geral de forma mensurável.
- Dois pontos a observar: o Caçador contra o Flautista foi de 74% a 55% e contra a Arqueira, de 61% a 56%. A amostra por chefe é pequena, então pode ser sorteio. **Não confirmado.**
- `npm run simular`, 30 runs por classe, nível rápido, depois das mudanças: Caçador 10%, Shinobi 30%, Hacker 3%. Serve só para ver que nada quebrou; a amostra é pequena demais para comparar classes.
- `npm run treinar` e `npm run classificar` **não foram refeitos**. O jogador simulado ainda não aprendeu a empilhar equipamentos, e as notas dos contratos são de antes.

## 11. Referência de desempenho

| Medida | Antes | Depois |
|---|---|---|
| Carregar o motor (Node) | 63 ms | 61 ms |
| Criar uma luta (mediana) | 0,19 ms | 0,30 ms |
| Luta em que o jogador só passa o turno (mediana) | 0,95 ms | 0,94 ms |
| `dist/jogo.js` | 2,93 MB | 2,94 MB |

A página fica utilizável em cerca de 0,16 s no servidor local. A pasta `dist` tem 24,6 MB, e as sete músicas somam 13,9 MB.

## 12. Limitações e pendências

- Linux, Firefox, Safari e celular sem teste.
- Treino do simulador e notas dos contratos por refazer.
- `dist/jogo.js` tem quase 3 MB; reduzir fica para outra etapa.

## 13. Riscos

- **Equipamentos que somam** podem criar combinações fortes demais com os Equipados. O simulador não mostra isso, porque não joga assim.
- Efeito novo que põe carta na mão precisa dizer a origem (`de`), ou a animação sai genérica.

## 14. Conclusão

O jogo está estável para seguir: testes, dados e montagem passam, e não há erro crítico conhecido. Faltam as conferências do item 12.

# Fase 1

| Item | Como ficou |
|---|---|
| Substituto | Entra na mão uma vez, depois da mão inicial |
| Verso das cartas | O verso equipado aparece na compra e no embaralhamento. O inimigo tem o dele |
| Origem das cartas | O motor informa de onde cada carta veio: baralho, descarte, campo, cópia, captura, arma, escolha ou criada |
| Slime de Esgoto | As Gotinhas não contam para a Divisão Celular |
| Poção Genérica | Cura 5 do herói ou de uma criatura aliada |
| Equipamentos | Cada criatura leva quantos você quiser, e todos somam |

**Escolha nossa, a confirmar:** a mesma maldição não acumula (a nova toma o lugar da igual); maldições diferentes somam.
