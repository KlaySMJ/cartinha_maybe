# Relatório da Fase 2

29/12/2026, ramo `prd-fases-0-1`. Base: `docs/fase-2-proposta.md`. Nenhuma regra de luta mudou.

| Item | Situação |
|---|---|
| Topo da luta, um só volume, título embaixo do nome, piadas ocultas | Pronto |
| Avisos de clique durante animação ("Aguarde a vez do chefe terminar.") | Pronto |
| Palavras-chave com ícone e explicação ao parar o mouse ou tocar | Pronto |
| Histórico da luta, em desenhos | Pronto |
| Menu, Guilda e Compêndio | Pronto |
| Selo novo e medalhas na conclusão | Pronto; falta K ver o selo |
| Tipo e estratégia nos baralhos; passivas que você já tem | Pronto |
| Perfil das classes, "Combina com" e gráfico de custos | Feitos e retirados a pedido de K |
| Fontes | Ficam as atuais, por decisão de K |

## Conferência

- Testes: 248 passam, 0 falham. Arquivo novo: `tests/fase02.test.js`.
- Visto no navegador em 1280x720 e 844x390: menu, Guilda, Compêndio, classes, baralhos, passivas, histórico e conclusão.
- **Não testado:** toque em celular de verdade, Firefox e Linux.

## Como desfazer

Cada parte está em um commit separado. As piadas voltam com `PIADAS = true`, em `src/ui/textos.js`.
