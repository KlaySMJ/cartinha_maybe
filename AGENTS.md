# Instruções para agentes

Vale para qualquer agente que trabalhe neste repositório. Responda a K em português do Brasil, de forma direta.

## Antes de fazer qualquer coisa

1. Leia `CLAUDE.md` inteiro: estado atual, decisões de K e o que está em andamento. Leia também `docs/memoria.md`: jeito de trabalhar de K, receita dos inimigos, ideias recusadas, pendências e números medidos.
2. Rode `git status` e `git log --oneline -5`. Se houver mudanças que não são suas, não as descarte: pergunte.
3. Ache a tarefa na tabela abaixo e leia os arquivos indicados **antes** de editar.
4. Se o pedido contrariar uma decisão registrada, avise K e pergunte antes de mudar.

## O que ler para cada tarefa

| Tarefa | Leia antes |
|---|---|
| Regra, custo, vida ou equilíbrio | `docs/regras.md`, `src/data/config.js` e a parte afetada de `src/engine` |
| Carta nova ou alterada | `docs/regras.md`, `src/data/cards/helpers.js`, um arquivo de cartas parecido e `src/engine/battle/effects.js` |
| Inimigo ou chefe | `docs/redesign/06_DIRECAO_E_IDEIAS.md`, `src/data/enemies`, `src/data/cards/enemies`, `src/data/passives/inimigos.js`, `src/engine/ai/index.js`, e `CH` em `src/ui/main.js` |
| Rodadas e recompensas | Seção 1.11 de `docs/regras.md`, `src/data/config.js` e `src/engine/run` |
| Tela, animação ou controle | `src/ui/main.js`, `src/styles/jogo.css` e `docs/redesign/03_UX_DESIGN_SYSTEM_E_MOTION.md` |
| Texto, nome ou piada | `docs/redesign/06_DIRECAO_E_IDEIAS.md` e `src/ui/textos.js` |
| Imagem | `docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md` e `docs/redesign/02_BIBLIA_NARRATIVA_E_VISUAL.md` |
| Som | `src/ui/som.js` e `src/ui/sons/LEIA.md` |

Os documentos de `docs/redesign` são longos: procure a seção do assunto em vez de ler tudo.

## Limites

- Não mude regra do jogo sem aprovação de K. O que está em `04_PROPOSTAS_NAO_APROVADAS.md` não está aprovado.
- Não edite `dist` à mão: é gerado por `npm run montar`.
- Não altere as frases `fine` das cartas nem apague as artes originais sem pedido.
- Não troque os desenhos provisórios por artes inventadas. As novas vêm de K.

## Antes de dizer que terminou

1. Rode `npm test`, que também monta o jogo. Todos os testes precisam passar.
2. Se mexeu em regra, carta ou inimigo, rode `npm run simular` e conte a K o que mudou na dificuldade.
3. Se mexeu na tela, abra o `index.html` e confira o que mudou. Se não puder abrir, diga isso.
4. Se mudou regra ou número, atualize `docs/regras.md`.
5. Atualize `CLAUDE.md` com o que foi feito, as decisões novas e o próximo passo.
6. Inclua o `dist` atualizado no commit.
