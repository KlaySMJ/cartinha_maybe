# Guild for Hire: sugestões para o futuro

Escrito em 27/12/2026, durante a implantação dos sistemas da guilda. **Nada daqui está no jogo nem foi aprovado.** São ideias para K escolher. As que vieram da análise de design continuam com o texto completo no documento "Guild for Hire: análise de design e roadmap"; aqui ficam só o resumo e o que mudou depois desta etapa.

## Por onde eu começaria

1. **Dragão Credor** no lugar do Boss Provisório. É o que mais falta: o contrato SSS hoje só dá 10 de vida a mais ao provisório.
2. **Letras Miúdas.** A bolsa e as notas já existem, e a cláusula seria mais um jeito de subir a nota de uma luta e receber por isso.
3. **Fornecedor de Confiança** (com 4 cartas de um tipo, ele sempre aparece nos pacotes). A oferta de carta especial já olha o baralho; os pacotes ainda não.

## Novas mecânicas

| Ideia | O que resolve | Já ajuda agora |
|---|---|---|
| Letras Miúdas: cláusula opcional antes da luta, por 1 ou 2 moedas | Risco escolhido pelo jogador | Bolsa e notas |
| Fiado: levar uma opção da loja sem pagar; o chefe final cobra | Um risco que atravessa a run | Bolsa. Depende do Dragão Credor |
| Carimbos: melhorar uma carta em vez de levar três | Baralho de 40 cartas | |
| Vizinhança: efeitos nas colunas ao lado | A coluna não vale nada hoje | |
| Achados: itens de uso único | Falta uma saída de emergência | |
| Ritmo da mana: começar com 2, e comprar carta com 3 de mana do turno 6 em diante | Primeiro turno vazio e mana que sobra | |
| Trocar a oferta de carta especial por 1 moeda | Outro uso para a bolsa | Bolsa e cartas especiais |

## Eventos especiais

- **Intervalo:** cena curta com duas ou três escolhas depois das rodadas 2, 4, 7 e 8, que só pagam pacote. Oito eventos já estão escritos na análise.
- **Semana temática no Serviço do Dia:** por exemplo, só chefes da rodada 6 em diante, ou dois chefes iguais seguidos. Sai da data, sem servidor.
- **Dia de Pagamento:** no Serviço do Dia de sexta, a loja aparece uma vez a mais.

## Progressão e conteúdo de longo prazo

- **Plantão:** depois da rodada 10, chefes em ordem sorteada, cada um com uma característica a mais. Reaproveita as dez características.
- **Do Outro Lado do Balcão:** jogar com o baralho de um chefe vencido.
- **Finais diferentes** conforme a classe do contrato.
- **Quarta classe**, só com as três atuais niveladas. Propostas em `docs/fase-7-proposta.md`.

## Conquistas adicionais

- Para os sistemas que faltam: Sem Pendências, Todos os Carimbos, Doutor em Tudo, Inquilinos Satisfeitos, Li e Aceito e Fiado Só Amanhã.
- **Contra a Corrente:** vencer uma run escolhendo sempre o contrato mais difícil do quadro.
- **Freelancer:** vencer com 6 cartas de outra classe no baralho.
- **Trocou de Lado:** vencer uma run com cada poder heroico.

## Recompensas

- **Lembrança do Chefe:** alguns chefes oferecem uma carta própria no lugar do pacote.
- **Gorjeta:** 1 moeda por vencer com 90% da vida. Só depois de medir a economia nova.
- **Retratos na parede do menu**, com os chefes vencidos. A Ficha já sabe quais são.

## Novos arquétipos

Só valem a pena quando os 15 atuais forem escolhas claras: cada tipo novo dilui os outros.

- **Caçador, Montaria:** duas criaturas viram uma.
- **Shinobi, Disfarce:** a criatura entra virada para baixo e o chefe não sabe qual é.
- **Hacker, Vazamento:** cartas que mexem na mão do inimigo, como a Cópia Pirata.

## Interações entre cartas

- **Especialidades:** com 8 cartas do mesmo tipo, um bônus por luta. A conquista Carteira Assinada já conta isso.
- **Freela com nome:** uma carta neutra que fica mais forte se houver cartas de duas classes no baralho.
- Trocar três das sete cartas inimigas com o texto "Compre 2 cartas" por versões com a piada do chefe.

## Interface

- **Prévia de dano** ao mirar (proposta 1 de `redesign/04_PROPOSTAS_NAO_APROVADAS.md`).
- **Primeiro Dia:** a primeira luta ensina jogando, com até cinco avisos curtos.
- Filtro de "só o que falta" nas conquistas, que agora são muitas.
- Mostrar o progresso de uma descoberta durante a luta, quando ela anda.

## Balanceamento

Medições de 27/12, no simulador rápido.

- **Hacker inicial.** Vence 6% das runs, contra 38% do Caçador e 59% do Shinobi. A regra "sem vantagem" foi aplicada como estava escrita, mas não resolveu: com o quinto tipo (Ao Vivo) liberado, ele vai a 48%. Opções: liberar o Ao Vivo desde a primeira run, dar mais compra ao baralho inicial ou começar com o Desfazer (34%).
- **Curva dos chefes.** As rodadas 8 e 9 têm lutas mais fáceis que a 7: Cobra, Centauro e Guerreira ficam entre 88% e 99%. A 7 poderia afrouxar e a 9, apertar.
- **Caçador contra o Flautista (50%)** é a luta mais desigual do jogo.
- **Boss Provisório:** 87% para o Caçador e 59% para o Shinobi.
- **Botnet** é o mais fraco dos poderes alternativos.

