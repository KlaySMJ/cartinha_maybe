# Proposta da Fase 2: interface e identidade visual

29/12/2026. Nada daqui está no jogo. Base: seções 5, 6, 7.3, 8, 9.1 e 9.2 de `melhorias q eu vi.txt`. Nenhuma regra de luta muda.

## Decisões de K

Três pontos do pedido mudam algo que você já tinha decidido ou precisam da sua escolha. O resto segue o PRD.

| # | Ponto | Situação | Recomendação |
|---|---|---|---|
| 1 | Fontes | Hoje, títulos, nomes e botões usam Grandstander. O PRD pede Grenze Gotisch (letra gótica) no logotipo e nos títulos e Bree Serif no nome das cartas | Fazer primeiro só uma tela de comparação, antes e depois, e você aprova antes de trocar no jogo todo |
| 2 | Histórico da luta | Você tinha tirado as "Últimas ações" da mesa. O PRD pede um painel recolhido | Botão pequeno ao lado de Som. Nada fica aberto na mesa |
| 3 | Nomes das palavras-chave | O PRD pede proposta antes de renomear | Mudar só três, na forma do verbo (tabela abaixo) |

## O que muda em cada tela

### Menu

Hoje são sete botões do mesmo tamanho. A proposta fica com quatro, no mesmo lugar. O desenho do fundo e os personagens não mudam.

| Botão | O que abre |
|---|---|
| **Continuar** (ou **Nova run**, se não houver run salva) | Direto no jogo |
| **Jogar** | Nova run e Serviço do Dia. Sem run salva, vira só Serviço do Dia |
| **Guilda** | Ficha, Conquistas e Balcão, em abas |
| **Compêndio** | Cartas, Classes, Passivas, Palavras-chave, Chefes e Como jogar |

**Chefes** no Compêndio é a mesma tela que já existe na Ficha: quem você não enfrentou aparece como "???". A lista de cartas dos inimigos continua só no modo de teste.

Os Ajustes continuam no ícone do topo. Idioma e desempenho entram neles nas Fases 3 e 4. Os botões de teste continuam só em `index.html#teste`.

### Título do jogador

Na placa do herói, o título está acima do nome da classe. Passa para baixo, menor. Hoje é o único lugar em que o título aparece. A Ficha e a tela de conclusão passam a mostrar também, no mesmo formato.

### Classes

Entram três linhas por classe, com ícone. Textos nossos, para você ajustar:

| Classe | Joga com | Ponto forte | Limitação |
|---|---|---|---|
| Caçador | Muitas criaturas baratas | Enche a mesa e repõe quem morre | Criaturas frágeis |
| Shinobi | Arma que cresce | Dano direto do herói | Perde vida ao atacar criaturas |
| Hacker | Magias e bots | Muitas jogadas no mesmo turno | O baralho acaba cedo |

A frase de cada classe continua.

### Baralhos

Cada baralho ganha o tipo principal, a curva de mana em barrinhas e uma linha de estratégia. O trancado já pode ser visto sem ser escolhido, e isso continua.

### Passivas

- A tela de escolha passa a mostrar as passivas que você já tem.
- Cada opção mostra o tipo de carta com que combina e quantas cartas dessas há no seu baralho ("4 cartas suas usam isto"). É só a contagem, sem dizer qual escolher.
- Passiva que não depende de um tipo não mostra nada.

### Palavras-chave

O jogo já tem um catálogo (`src/data/keywords.js`, 14 termos), mas a explicação só aparece com a carta ampliada. Passa a aparecer ao parar o mouse ou tocar no termo, também nas passivas, com ícone. O Compêndio ganha a lista.

"Ao entrar", "Ao morrer" e "Em campo" ganham um estilo próprio, porque são condições, e não palavras-chave.

| Hoje | Proposta | Motivo | Conflito |
|---|---|---|---|
| Capture | **Capturar** | `docs/regras.md` já usa assim | A carta diz "Capture", e o catálogo precisa reconhecer as duas formas |
| Cale | **Calar** | Nome do efeito, não uma ordem | O mesmo |
| Inverta | **Inverter** | O mesmo | O mesmo |
| Investida, Esquivo, Atropelar, Tributo, Oferenda, Veneno, Fumaça, Arremesso | Ficam | Claros e já conhecidos | Nenhum |
| Garantia | Não vira palavra-chave | Só uma carta usa o efeito | Nenhum |
| Maldição | **Entra no catálogo**, com o mesmo nome | 9 cartas usam o termo e nada o explica | Nenhum |

**Erro achado:** a explicação de "Ao entrar" não diz que o efeito não ativa quando a criatura é invocada por outra carta. A regra é essa; falta só o texto.

### Histórico da luta

O motor já escreve uma frase para a maioria dos eventos ("Troll da Ponte: Pedregulho."). Falta juntar por turno, mostrar e completar os que não têm frase, como dano, invocação e equipamento.

- Fica guardado com a luta salva, em arquivo separado do estado dela.
- Carta comprada pelo inimigo aparece só como "comprou 1 carta". Passiva secreta não aparece antes de agir.

### Motivos de bloqueio

Quase pronto: o motor já explica por que uma carta ou o poder não pode ser usado, e a loja já mostra o motivo na própria opção. Falta avisar no clique feito durante uma animação ("Aguarde a jogada terminar."). Junto, confiro uma a uma as situações listadas no PRD.

### Piadas

As frases saem também do Compêndio, com uma chave única no código para voltarem. Nenhum texto é apagado: 448 cartas têm a frase nos dados, e as demais, em `textos.js`. Nomes engraçados ficam. Isso muda a sua decisão anterior, mas o PRD é explícito, então não pus como pergunta.

## Ordem

Cada passo vira um commit, com testes e conferência em 1280x720 e 844x390.

1. Piadas ocultas, título embaixo do nome e motivos de bloqueio.
2. Palavras-chave interativas.
3. Histórico da luta.
4. Menu.
5. Classes, baralhos e passivas.
6. Fontes, se você aprovar a comparação.

## Riscos

- **Fontes:** o nome mais longo ("Tartaruga de Barriga pra Cima") precisa caber na carta em 844x390. Ainda não testei nenhuma das fontes novas no jogo. A Bree Serif só tem um peso, sem negrito.
- **Licença:** Grenze Gotisch, Bree Serif e IM Fell English usam a licença aberta OFL, que permite distribuir junto com o jogo.
- **Celular:** parar o mouse não existe no toque. O toque no termo não pode jogar a carta sem querer.
- **IM Fell English:** é opcional no PRD. Recomendo deixar fora, para não somar uma quarta letra à tela.
