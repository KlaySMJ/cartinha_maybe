# Relatório da Fase 3: português, inglês e espanhol

29/12/2026, ramo `prd-fases-0-1`. Base: `docs/fase-3-proposta.md`. Nenhuma regra de luta mudou.

| Item | Situação |
|---|---|
| Português padronizado antes de traduzir | Pronto. Antes e depois em `docs/fase-3-textos.md` |
| Inglês e espanhol completos: 500 cartas, 79 passivas, 15 palavras-chave e os textos das telas e das lutas | Prontos |
| Escolha do idioma em Ajustes, salva; na primeira vez, segue o navegador | Pronto |
| `npm run validar` acusa tradução que falta, número trocado, palavra-chave esquecida e sobra | Pronto; também para a montagem |
| Frases de piada | Fora da tradução, porque estão ocultas |
| Palavras desenhadas nas artes | Em português. Só o selo "Quitado" muda: "Paid" e "Saldado" |

## Conferência

- Testes: 255 passam, 0 falham. `tests/idiomas.test.js` joga 72 lutas em cada idioma: o resultado é o mesmo, e nenhuma mensagem fica em português.
- Visto e medido em 1280x720 e 844x390, nos três idiomas: 498 cartas, 46 abas da Guilda e do Compêndio, missões dos 24 chefes, baralhos, pagamento, loja, passivas e conclusão. Uma luta foi aberta em inglês e jogada por um turno.
- Frases que não cabiam foram encurtadas. O quadro da missão subiu um pouco, porque em português o botão já passava 8 px da borda em dois chefes.

## Falta

- **Revisão por quem fala inglês e espanhol como primeira língua.** As traduções são nossas, inclusive os nomes engraçados adaptados.
- Celular de verdade, Firefox e Linux não foram testados.
- O texto de cada carta não foi comparado com o código dela. A conferência garante que os três idiomas dizem os mesmos números, e não que o português descreve o efeito certo.
- As ferramentas de teste (`index.html#teste`) e o aviso "O jogo precisa de JavaScript" continuam em português.

## Bônus sem duração

Um bônus sem prazo no texto vale enquanto a criatura ou a arma existir. Os temporários sempre dizem "neste turno" ou "por N turnos".
