# Relatório da Fase 4: animações e desempenho

29/12/2026, ramo `prd-fases-0-1`. Nenhuma regra de luta mudou, por isso não houve simulação.

| Item do PRD | Situação |
|---|---|
| Configurações gráficas | Pronto: Qualidade visual em Ajustes (Completa, Reduzida, Mínima) |
| Invocações especiais | Pronto: entrada própria e um efeito para cada uma das 30 cartas especiais |
| Carregamento | Pronto: jogo de abertura menor e luta carregada durante a tela da missão |
| Diálogos dos chefes | Proposta em `docs/fase-4-proposta.md`, à espera de K |
| Sons do Caçador | Revisão e briefing na mesma proposta, à espera de K |

## O que mudou

- **Qualidade visual:** Reduzida tira sombras, brilhos e metade das partículas. Mínima tira também os efeitos das especiais. Dano, vida, alvos e contorno azul aparecem em todas. Sem escolha, o jogo segue o aparelho.
- **Entrada das especiais:** a carta para no centro com raios na cor da classe; a criatura desce numa coluna de luz. Só nas cartas do jogador.
- **Efeito de cada especial**, a pedido de K: em `src/ui/especiais.js`, de 0,8 a 1,5 segundo. Desenhos nossos, para K ajustar.
- **Efeitos sonoros** saíram do `jogo.js` para `dist/efeitos.js`, que carrega no primeiro toque.
- **Tela da missão:** cenário, vozes, música e imagens da próxima luta carregam enquanto o jogador lê.
- **Redesenho:** só o que mudou na mesa é redesenhado.

## Antes e depois

| Medida | Antes | Depois |
|---|---|---|
| `jogo.js` | 3,1 MB | 1,3 MB |
| Baixado na abertura | 3.887 KB | 2.047 KB |
| Arquivos na abertura | 7 | 7 |
| Tempo até o menu, neste PC | cerca de 0,2 s | cerca de 0,2 s |
| Arquivos buscados ao entrar na primeira luta | não medido | 0 (10 já vieram na missão) |

O ganho no tempo só deve aparecer em aparelho lento: neste PC não dá para ver diferença. A memória variou demais entre medições para comparar.

## Conferência

- Testes: 257 passam, 0 falham. Dois são novos (`tests/fase04.test.js`): efeitos fora do `jogo.js` e toda carta especial com efeito.
- Os 30 efeitos foram vistos um a um em 1280x720, congelados no meio. Quatro estavam fracos e foram refeitos: T. Rex, Cavalo de Troia, Lich e Satélite.
- Jogados da mão, um de cada tipo: criatura (Fênix), equipamento (Espada na Pedra), magia (Chuva de Shurikens), arma (Espada que Fala) e campo (Bola de Cristal, em 844x390). Nada sobrou na tela.
- Ataque e passagem de turno na qualidade Mínima.
- Abertura direta do `index.html`, sem servidor: menu aparece.

## Não testado

- Celular de verdade, Firefox, Safari e Linux.
- Quadros por segundo em cada nível de qualidade.
- Como os efeitos soam: usam sons que já existiam.

## Para ver os efeitos

Abra `index.html#teste`, menu, **Testar cartas novas (C)**: as especiais agora aparecem na lista. Ou, durante uma luta de teste, `efeito('fenix')` no console.
