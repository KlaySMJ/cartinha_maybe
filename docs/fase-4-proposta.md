# Proposta da Fase 4: falas dos chefes e sons do Caçador

29/12/2026. As falas (seção 1) entraram no jogo em 31/12, com os 24 chefes; Lobo Solitário (emo) e Alfa ("Chad") foram reescritos a pedido de K, em `src/ui/falas.js`. Base: seções 9.3 e 10 de `melhorias q eu vi.txt`. O resto da Fase 4 já foi feito: veja `docs/relatorio-fase-4.md`. Nenhuma regra de luta muda.

## Decisões de K

| # | Ponto | Recomendação |
|---|---|---|
| 1 | As piadas das cartas estão ocultas desde 29/12. As falas dos chefes podem ter humor? | Sim. São curtas, aparecem pouco e são do personagem, não da carta. Rodolf fica sério |
| 2 | Quantidade | Começar com 3 chefes (Silverpawn, Medusa e Rodolf), você joga, e depois os outros 21 |
| 3 | Frases da tabela abaixo | Riscar ou trocar as que não gostar |
| 4 | Sons do Caçador | Gerar no ElevenLabs os 4 sons da seção 2 |
| 5 | Som próprio para a entrada das cartas especiais | Gerar junto, um só para as três classes |

## 1. Falas dos chefes

### Como aparecem

- Um balão pequeno ao lado do chefe, por cerca de 2,5 segundos. Não recebe clique e some se o jogador escolher um alvo.
- Não cobre vida, mana, criaturas nem os ícones de passiva.
- A luta nunca espera a fala terminar.
- Um botão em Ajustes desliga.

### Quando aparecem

| Momento | Chance |
|---|---|
| Começo da luta | Sempre |
| Metade da vida ou evento próprio (a coroa que racha, o Bis) | Sempre, uma vez |
| Derrota do chefe | Sempre |
| Habilidade especial | Uma em cada três |
| Está ganhando ou perdendo por muito | Uma vez por luta cada |
| Sem motivo | Rara, e nunca nos dois primeiros turnos |

- Intervalo mínimo de 2 turnos entre falas, menos na metade da vida e na derrota.
- A mesma frase não se repete na mesma luta.
- Cada fala terá um nome próprio, para receber uma voz gravada depois sem mudar o código.
- As frases entram em inglês e espanhol junto com o português.

### Os três primeiros

| Momento | Silverpawn | Medusa | Rodolf |
|---|---|---|---|
| Começo | "Boa noite, porão!" | "Fala baixo. Por favor." | "Ajoelhe-se." |
| Habilidade | "Essa é com a pata esquerda." | "Quem mexeu na cortina?" | "Isto agora é meu." |
| Está ganhando | "Tá pedindo bis?" | "Viu? Silêncio resolve." | "Era só isso?" |
| Está perdendo | "Meu empresário vai ligar." | "Eu devia ter ficado na cama." | "Ainda estou de pé." |
| Metade da vida | "Agora vem o solo." | "Ok. Agora acordei." | "Esta coroa custou mais que o seu sangue." |
| Sem motivo | "Alguém viu meu baixista?" | "Tem água nessa caverna?" | "Continue. Quero ver até onde vai." |
| Derrota | "Isso ficou gravado?" | "Finalmente. Silêncio." | "O rei não cai." (antes de levantar) |

Quando o javali morre, Rodolf não fala nada.

### Os outros

| Chefe | Começo | Metade da vida | Derrota |
|---|---|---|---|
| Rei dos Ratos | "O porão já tem dono." | "Chamem os primos!" | "Eu volto pelo ralo." |
| Lobo Solitário | "Eu trabalho sozinho." | "Tá. Talvez um amigo ajudasse." | "Au." |
| Slime de Esgoto | "Blub." | "Blub?!" | "Bl..." |
| Bando de Goblins | "Dívida? Que dívida?" | "Dá pra parcelar?" | "Põe na conta." |
| Esqueletos do Cemitério | "A festa é até o sol nascer." | "Quem pegou minha perna?" | "Tô morto. De novo." |
| Cogumelo Tóxico | "Cheira. Pode cheirar." | "Não era pra lavar!" | "Eu era orgânico." |
| Bruxa do Brejo | "Intimação? Quarta gaveta." | "Agora eu fiquei ofendida." | "Falem com meu gato." |
| Troll da Ponte | "Tem trocado?" | "O pedágio subiu." | "Pode passar." |
| Alfa da Matilha | "Sente a energia." | "Isso é só aquecimento." | "Perdi o foco. Foi isso." |
| Mímico | "Sou um baú." | "Um baú bravo." | "Tá. Não era um baú." |
| Disco Voador | "Viemos pelas vacas." | "Isso não estava no manual." | "Uma estrela para este planeta." |
| Vampiro de Praia | "Alguém tem protetor?" | "Quem fechou o guarda-sol?" | "Eu devia ter vindo à noite." |
| Flautista Desafinado | "Essa é inédita." | "Vou aumentar o volume." | "Vocês não entendem de arte." |
| Cavaleiro sem Cabeça | "Alguém viu minha cabeça?" | "Estou perdendo a cabeça!" | "Achei. Tarde demais." |
| Paladino Vaidoso | "Esse é meu melhor ângulo." | "No rosto, não!" | "Pelo menos caí bonito." |
| Feiticeira Indecisa | "Essa varinha. Não, essa." | "As duas. Pronto." | "Eu sabia que era a outra." |
| Arqueira Míope | "Quem está aí?" | "Acertei? Alguém confirma?" | "Aquilo era uma árvore?" |
| Lince | "Quantos vasos!" | "Ainda sobrou um vaso." | "Quem vai limpar isso?" |
| Cobra no Barril | "Sou um barril." | "Barril ferido. Preciso de apoio." | "Missão encerrada." |
| Centauro ao Contrário | "O que foi? Nunca viu?" | "Fala isso na minha cara. Qual delas?" | "Fui de costas." |
| Guerreira Blá-Blá-Blá | "Tá, já entendi." | "Resume." | "Blá, blá, perdi." |

## 2. Sons do Caçador

### O que encontrei

O jogo já iguala o volume de todos os efeitos antes de tocar. Medi os arquivos; não ouvi os sons, então o gosto é com você.

| Momento | Hoje | Situação |
|---|---|---|
| Poder heroico | `poder_cacador`, 1,65 s de som | Tem som próprio. Dura mais que o do Shinobi (1,15 s) e menos que o do Hacker (1,86 s) |
| Magia | `magia_cacador` | Gravado muito baixo (pico de -16 dB). O jogo precisa aumentar bastante, e isso pode trazer chiado. O do Shinobi está ainda mais baixo (-25 dB) |
| Captura | O mesmo `magia_cacador` | Não dá para distinguir de uma magia |
| Equipar criatura | `pasta`, o som de jogar qualquer carta | Sem som próprio, num tipo de carta que é da classe |
| Ataque com arma, dano, bloqueio, vitória e derrota | Iguais nas três classes | Deixar assim: são sons da luta, e você já escolheu o `baque` e a `lampada` |
| Invocação | 43 criaturas, 26 vozes | 6 criaturas sem voz: Goblin Sindicalista, Hipopótamo da Recepção, Motoboy Dimensional, Estilista de Armaduras, Gerente de Plantão e Hidra de Estimação |
| Vozes repetidas | `armadura` em 4 cartas; `trex` em 3 | O Mamute e o Elefante entram com a voz do T. Rex |

### O que gerar

Todos em `.mp3`, sem música, sem fala, sem eco longo e com o som começando logo.

| Arquivo | Quando toca | Descrição para o ElevenLabs | Duração |
|---|---|---|---|
| `captura` | Criatura capturada | Large net whooshes through the air and snaps tight around a struggling creature, rope creak, cartoon game sound effect, dry, no music | 0,8 s |
| `equipa` | Equipamento em criatura | Leather strap pulled tight and a metal buckle clicks shut, light armor clink, cartoon game sound effect, dry, no music | 0,5 s |
| `magia_cacador` (troca) | Magia do Caçador | Short wooden hunting whistle blow followed by a quick leaf rustle, warm and playful, cartoon game sound effect, dry, no music | 0,8 s |
| `inv_elefante` | Mamute e Elefante | Short comedic elephant trumpet with one heavy footstep, cartoon game sound effect, dry, no music | 1 s |
| `especial` | Carta especial de qualquer classe entra | Rising magical shimmer that ends in a deep soft impact, heroic but short, cartoon game sound effect, dry, no music | 1 s |

As 6 vozes que faltam ficam para um lote com as 5 do Shinobi e as 5 do Hacker que também não têm.
