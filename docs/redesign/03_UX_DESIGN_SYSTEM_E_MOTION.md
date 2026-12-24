# Guild for Hire: UX, design system e motion

Documento de especificação. Nada aqui foi programado. As medidas usam 1920 × 1080 como base.

# Parte 1: composições avaliadas

## Composição A, "Degraus" (escolhida)

Os combatentes ficam em diagonal: jogador embaixo à esquerda, adversário em cima à direita. O centro inteiro é cenário. A mão do jogador ocupa a base, a do adversário espia pelo topo.

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [1 progresso]            \ \ │ │ / /  [3 deck][4 descarte]          [5 menu] │
│                           [2 mão rival]                        ╭────╮        │
│                                                                │ 6  │ [7]    │
│ [9 livro]      [10]     (C1)      (C2)      (C3)               │rival│       │
│ últimas        campo      degrau de trás: adversário           ╰────╯        │
│ ações          rival                                        [8 mana rival]   │
│                - - - - - linha natural do piso - - - - -                     │
│                                                                              │
│              [12]      (J1)       (J2)       (J3)            ╭──────╮        │
│ [13 arma]    campo       degrau da frente: jogador           │  11  │        │
│  ╭─────╮   aliado                                            │sineta│        │
│  │ 14  │ [15 poder]                                          ╰──────╯        │
│  │herói│              [16 dica de contexto]                                  │
│  ╰─────╯              ╱  ╱ ╱  │  │  ╲ ╲  ╲                                  │
│ [17 passivas]        ╱  ╱ ╱ [19 mão] ╲ ╲  ╲         [20 deck] [21 descarte]  │
│ [18 mana ●●●●○○○]                                                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Nº | Elemento | Zona em px (x1, y1, x2, y2) | Objeto e comportamento |
|---|---|---|---|
| 1 | Progresso da run | 40, 24, 380, 84 | Barbante com tachinhas; a missão atual tem bandeirinha |
| 2 | Mão do adversário | 660, 0, 1260, 76 | Leque invertido, versos rosa, só a metade de baixo aparece |
| 3 | Deck do adversário | 1300, 0, 1400, 110 | Pilha com contagem |
| 4 | Descarte do adversário | 1420, 0, 1500, 100 | Espeto de papel |
| 5 | Menu | 1820, 24, 1890, 94 | Molho de chaves |
| 6 | Retrato do adversário | 1560, 110, 1770, 320 | Círculo de 160, vida em lacre, proteção no alto |
| 7 | Passiva do adversário | 1790, 130, 1890, 230 | Objeto da passiva, da rodada 3 em diante |
| 8 | Mana do adversário | 1560, 330, 1840, 366 | Tinteiros pequenos |
| 9 | Histórico | 40, 200, 140, 440 | Livro-caixa e as 3 últimas ações em miniatura |
| 10 | Campo do adversário | 440, 230, 540, 330 | Selo da magia de campo com turnos restantes |
| C1 a C3 | Criaturas inimigas | Centros em x 680, 960 e 1240; pés em y 405 | 200 × 260 cada |
| 11 | Controle de turno | 1605, 445, 1795, 635 | Sineta. Acende quando não há mais jogadas |
| 12 | Campo do jogador | 400, 500, 500, 600 | Selo da magia de campo |
| 13 | Arma equipada | 75, 540, 185, 650 | Arma com ataque e durabilidade, só no Shinobi |
| 14 | Retrato do jogador | 150, 660, 365, 880 | Círculo de 176, vida em lacre, proteção no alto |
| 15 | Poder heroico | 370, 650, 475, 755 | Anel que enche com o requisito; mola na recarga |
| 16 | Dica de contexto | 760, 764, 1160, 790 | Uma linha: "Escolha uma coluna livre." |
| J1 a J3 | Criaturas do jogador | Centros em x 640, 960 e 1280; pés em y 735 | 240 × 300 cada |
| 17 | Passivas | 150, 890, 400, 950 | Até 4 objetos de 56 |
| 18 | Mana | 90, 975, 460, 1050 | Até 7 tinteiros e o número "4/7" |
| 19 | Mão do jogador | 475, 800, 1445, 1080 | Leque |
| 20 | Deck | 1640, 900, 1790, 1050 | Gaveta com contagem; coral com 3 cartas ou menos |
| 21 | Descarte | 1800, 930, 1896, 1050 | Espeto de papel |

Conferi por cálculo que nenhuma dessas zonas se sobrepõe. Falta validar com as artes reais.

**Equipamentos** ficam em selo redondo de 56 px no ombro da criatura. Maldição tem borda violeta e lacre rachado.
**Armadura** não existe nas regras. O lugar "proteção", no retrato, mostra só a Fumaça. O Firewall aparece no selo de campo, e o Antivírus Vencido, na fileira de passivas.

## Composição B, "Frente a frente" (descartada)

Os dois retratos ficam centralizados, um em cima e um embaixo, com os objetos em duas colunas laterais.

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [menu]              \ │ mão rival │ /                       [deck][descarte] │
│ [progresso]            ╭ retrato rival ╮ [vida] [passiva]                    │
│                          (C1)   (C2)   (C3)                                  │
│ [histórico]         - - - - - - - - - - - - - -                    [sineta]  │
│                          (J1)   (J2)   (J3)                                  │
│ [passivas]         [arma] ╭ retrato herói ╮ [poder]                          │
│ [mana]              ╱ ╱ ╱   mão do jogador   ╲ ╲ ╲          [deck][descarte] │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Critério | A | B |
|---|---|---|
| Altura livre para as criaturas | 260 e 300 px | Cerca de 200 px, porque os retratos ocupam o centro |
| Cenário visível | Maior | Coberto pelos retratos |
| Identidade própria | Diagonal, pouco comum no gênero | Muito próxima de Hearthstone |
| Distância do ataque ao herói | Longa e legível | Curta |
| Risco | O retrato rival fica longe da mão dele | Retrato perto demais da carta em hover |

A escolhida é a **A**. O risco dela se resolve com um fio de luz entre a mão e o retrato rival quando ele joga.

## As três resoluções

| | 1920 × 1080 | 1366 × 768 | 1280 × 720 |
|---|---|---|---|
| Escala geral | 1 | 0,711 | 0,667 |
| Carta na mão | 176 × 264 | 140 × 210 | 132 × 198 |
| Espaço entre 7 cartas | 130 | 92 | 86 |
| Largura com 7 cartas | 957 | 690 | 647 |
| Carta em hover | 300 × 450 | 270 × 405 | 260 × 390 |
| Texto de regra em hover | 15 | 14 | 13 |
| Área mínima de clique | 56 | 40 | 40 |

A cena é um palco 16:9 centralizado. Em outra proporção, o cenário preenche o resto. Nunca há rolagem na luta.

Na mão em repouso, custo, arte e nome bastam. Nomes longos, como "Assassina de Agenda Cheia", usam duas linhas. A regra é lida no hover.

# Parte 2: interação

## Mão do jogador

- **Leque:** espaço entre cartas é o menor valor entre 74% da largura da carta e o que couber na zona. Rotação de até 4 graus por posição, com máximo de 12 nas pontas. As pontas descem até 22 px.
- **Hover:** a carta endireita, sobe e cresce para 300 × 450. As vizinhas se afastam 46 px, a segunda 20 px.
- **Inspeção:** botão direito ou toque longo. Carta de 420 × 630 à esquerda, com glossário.
- **Arrastar:** a carta segue o ponteiro com atraso de 60 ms e inclina conforme a velocidade, até 10 graus. Acima de y 780, vira miniatura e as colunas válidas acendem.
- **Soltar em lugar inválido:** volta à posição com a animação de retorno. A dica diz o motivo.
- **Clique:** tudo o que se arrasta também funciona com clique e depois alvo.
- **Teclado:** setas percorrem, Enter confirma, Esc cancela, E encerra o turno.

## Mão do adversário

De 0 a 7 versos, em leque invertido, sem hover de conteúdo. A quantidade aparece em número ao passar o mouse. A carta jogada desce ao centro, vira e fica 700 ms em destaque antes do efeito.

## Alvos

- Mirar desenha uma corda de barbante do atacante ao ponteiro, com alfinete na ponta.
- Alvo válido: contorno manila e leve elevação. Inválido: 45% de opacidade.
- Mesa ocupada: ao mirar o herói, as criaturas que o protegem dão um passo à frente.

## Estados da criatura

| Estado | Sinal |
|---|---|
| Pode atacar | Filete manila e respiração mais viva |
| Aguardando | Ampulheta e pálpebra baixa |
| Já atacou | Saturação em 70% |
| Atributo aumentado | Número verde com seta |
| Atributo reduzido | Número violeta |
| Ferida | Número da vida em coral |
| Esquivo | Contorno tracejado de fumaça |
| Oferenda disponível | Tigela clicável no pé |

# Parte 3: design system

## Tipografia

Comparei a cobertura de português e a largura dos 115 nomes de carta em cinco famílias do Google Fonts. Todas cobrem os acentos.

| Fonte | Decisão |
|---|---|
| **Grandstander** 700 e 800 | **Escolhida** para nomes, títulos e números. Parece letra de cartaz desenhada à mão e combina com o contorno |
| **Atkinson Hyperlegible Next** 400 e 700 | **Escolhida** para regras e interface. Criada para legibilidade, com letras difíceis de confundir |
| Bricolage Grotesque | Boa, mas tem ar editorial e fica fria ao lado do desenho |
| Nunito Sans | Legível, sem personalidade para títulos |
| Baloo 2 | Mais compacta, porém muito arredondada: puxa para o infantil |

| Uso | Fonte | Tamanho em 1920 |
|---|---|---|
| Título de tela | Grandstander 800 | 64 |
| Vida do herói | Grandstander 800 | 44 |
| Ataque e vida em campo | Grandstander 800 | 34 |
| Nome da carta em hover | Grandstander 700 | 22 |
| Botão | Grandstander 700 | 24 |
| Regra na inspeção | Atkinson 400 | 19 |
| Dica e histórico | Atkinson 400 | 18 |

## Cor

A paleta completa está na bíblia. Contrastes medidos:

| Par | Contraste | Uso |
|---|---|---|
| Tinta sobre papel | 14,1 | Todo texto de regra |
| Tinta sobre lilás | 11,0 | Aba de arma |
| Tinta sobre manila | 9,4 | Nome em criatura |
| Tinta sobre verde ou rosa | 6,2 e 6,1 | Nome em equipamento e campo |
| Papel sobre azul-carbono | 6,0 | Botões |
| Tinta sobre azul | 4,3 | Só nome grande e em negrito |
| Papel sobre coral | 3,3 | Só números grandes, com contorno de tinta |

| Semântica | Cor |
|---|---|
| Ação disponível, seleção | Manila `#F4BE3F` |
| Vida e dano | Coral `#E8503A` |
| Cura e aumento | Verde `#4FB286` |
| Mana | Ciano `#3FB6C9` |
| Maldição e redução | Violeta `#8A5FC4` |
| Fumaça | Lilás `#D8D3E3` |
| Jogador / adversário | Carbono `#4A4FB5` / Carimbo `#D93A6A` |

Nenhum estado depende só da cor: sempre há forma, ícone ou movimento.

## Tokens

| Grupo | Valores |
|---|---|
| Espaço | 4, 8, 12, 20, 32, 52, 84 |
| Raio | 6 etiqueta, 14 carta, 999 lacre |
| Contorno | 2 fino, 4 padrão, 6 destaque, sempre tinta |
| Sombra de contato | Elipse violeta `#4B3A78` a 45%, largura de 70% do sprite |
| Sombra de carta | Em repouso, 0 6 0 tinta a 35%. Erguida, 0 22 18 violeta a 40% |
| Camadas | 0 cenário, 10 sombra, 20 criatura, 30 efeito, 40 primeiro plano, 50 HUD, 60 mão, 70 carta em hover, 80 inspeção, 90 menu |

## Componentes

| Componente | Material | Normal | Hover | Pressionado | Inativo |
|---|---|---|---|---|---|
| Botão | Madeira pintada, borda de latão | Sombra dura de 6 | Sobe 3, brilho no latão | Desce 5, sem sombra | Madeira crua, texto a 60% |
| Sineta | Latão | Parada | Balança 4 graus | Amassa 8% e toca | Coberta por um pano na vez do rival |
| Lacre de vida | Cera | Liso | Mostra "18 de 20" | | Racha abaixo de 30% |
| Tinteiro | Vidro | Cheio | | | Vazio |
| Etiqueta de atributo | Latão ou cera | Número | Mostra a origem dos bônus | | |
| Selo | Papel com ilhó | Recorte da ilustração | Abre a carta | | |
| Pacote | Envelope lacrado | Fechado | Estufa | O lacre quebra | Barbante solto |
| Menu | Molho de chaves | Fechado | Tilinta | Abre um painel de etiquetas penduradas | |

Ícones são carimbos: forma única, legíveis a 24 px. Menus abrem como etiquetas presas por barbante, sem painel retangular.

# Parte 4: telas fora da luta

| Tela | Composição | Ação principal |
|---|---|---|
| Menu | Fachada da guilda. Título e etiquetas penduradas no terço esquerdo | Continuar ou Nova run |
| Protagonista | Três nichos. O escolhido dá um passo à frente e os outros ficam na penumbra | Contratar |
| Missão | Título de lenda em destaque e o pedido banal logo abaixo, no centro do quadro de avisos; chefe saindo do papel, passivas presas ao lado | Aceitar missão |
| Recompensas | Três envelopes nas bandejas. Ao abrir, as cartas do pacote se espalham | Levar este pacote |
| Vitória | Telhado ao amanhecer, protagonista à esquerda, chefe conformado à direita | Receber pagamento |
| Derrota | Calçada sob garoa, protagonista ao lado da caixinha | Voltar ao balcão |

# Parte 5: motion

**Curvas**

| Nome | Valor | Uso |
|---|---|---|
| `sai` | cubic-bezier(.2, .8, .2, 1) | Chegadas |
| `quica` | cubic-bezier(.34, 1.56, .64, 1) | Pouso e destaque |
| `recua` | cubic-bezier(.36, 0, .66, -.56) | Antecipação |
| `cai` | cubic-bezier(.55, 0, 1, .45) | Queda e impacto |
| `calma` | cubic-bezier(.4, 0, .2, 1) | Transições |

| Animação | Movimento | Duração (ms) | Easing | Antecipação | Impacto | Escala | Rotação | Estado final |
|---|---|---|---|---|---|---|---|---|
| Distribuição | Cartas saem da gaveta em arco, uma a cada 90 | 420 cada | `sai` | Gaveta abre 12 px, 120 | Leque reajusta a cada chegada | 0,6 a 1 | -25° ao ângulo do leque | Mão em leque |
| Compra | Carta sai do deck, vira no meio do caminho | 520 | `sai` | Deck afunda 4 px, 80 | Vizinhas abrem espaço, 180 | 0,6, 1,15, 1 | 180° no eixo Y | Carta na mão |
| Compra do rival | Verso desce da pilha à mão | 380 | `sai` | Nenhuma | Leque reajusta | 0,7 a 1 | 15° ao ângulo do leque | Verso no leque |
| Hover | Carta sobe até mostrar inteira | 140 | `sai` | Nenhuma | Vizinhas afastam 46 e 20 px | 1 a 1,7 | Ângulo do leque a 0° | Carta reta e ampliada |
| Seleção | Carta ergue 30 px, sombra cresce | 160 | `quica` | Desce 4 px, 40 | Filete manila acende | 1 a 1,08 | 0 a 3° | Presa ao ponteiro ou erguida |
| Arrastar | Segue o ponteiro com atraso de 60 | Contínua | Mola 0,18 | Nenhuma | Colunas válidas pulsam a cada 900 | 1,08 a 0,8 sobre o campo | Até 10°, pela velocidade | Sobre a coluna |
| Retorno | Volta em curva para a mão | 320 | `quica` | Treme 6 px na horizontal, 120 | Leque fecha | 0,8 a 1 | Até o ângulo do leque | Posição original |
| Invocação | Personagem salta da janela da carta e cai na coluna; a carta vira papel picado | 780 | `recua`, depois `cai` | Carta encolhe para 0,92, 140 | Poeira, cenário treme 3 px; grandes, 7 px | Sprite 0,4, 1,12, 1, com achatamento de 12% | -6 a 0° | Em pé, respirando |
| Ataque | Recua 36 px, avança até o alvo, para, volta | 640 (160, 110, 70 de pausa, 300) | `recua`, `cai`, `sai` | Recuo e inclinação para trás | Pausa de 70, corte e estrela no contato | 1, 1,1, 1 | -8, 12, 0° | Na própria coluna |
| Dano | Alvo empurrado 18 px, número salta | 420 | `cai`, `sai` | Nenhuma | Clarão papel de 60; número coral sobe 40 px | 1, 0,94, 1; número 0,5, 1,4, 1 | 6° contra o golpe | Vida nova no lacre |
| Cura | Folhas e gotas sobem em espiral | 700 | `calma` | Sprite inspira, 120 | Número verde sobe devagar | 1, 1,05, 1 | 0 | Vida nova |
| Destruição | Sprite congela, vira silhueta de papel e se rasga; o lacre quebra | 900 | `recua`, `cai` | Congela 140 e perde a cor | Seis pedaços de cera; fantasia ou objeto cai por último | 1, 1,06, 0 | 0 a 14° | Coluna livre, carta voa ao descarte em 300 |
| Equipamento | Carta vira selo, barbante dá uma volta e aperta | 620 | `sai`, `quica` | Barbante estica, 100 | Selo bate no ombro; maldição solta fumaça violeta | 1 a 0,3 | 360° no selo | Selo de 56 px |
| Habilidade | Objeto de ofício reage e solta o efeito ao alvo | 560 | `quica` | Ícone da palavra-chave brilha, 160 | Rastro de tinta de 240 até o alvo | Ícone 1, 1,5, 1 | Ícone -12, 0° | Ícone volta ao repouso |
| Alteração de atributo | Número gira como carimbo e bate | 360 | `quica` | Número sobe 6 px, 60 | Marca de tinta; setas se for aumento | 1, 1,5, 1 | -10 a 0° | Novo valor na cor do estado |
| Poder heroico | Retrato avança; objeto do poder cruza o palco | 1100 | `recua`, `quica` | Cenário escurece 35%, 200 | Pausa de 90 | Retrato 1, 1,25, 1 | 0, -4, 0° | Mola de recarga no lugar |
| Mudança de turno | Sineta toca, luz do cenário muda de lado | 900 | `calma` | Sineta amassa, 90 | Ondas de som; tinteiros enchem a cada 60 | Sineta 0,92, 1,06, 1 | ±10° | Lado ativo iluminado |
| Carta do rival | Verso desce, vira, fica visível, faz efeito | 1300 (300, 200, 700, 100) | `sai`, `calma` | Fio de luz retrato-mão, 120 | Leque rival fecha | 0,55 a 1,2 | 180° no eixo Y | Efeito aplicado |
| Reação dos personagens | Respiração contínua; troca de expressão no dano e no poder | 2600 em ciclo; troca em 80 | `calma` | Nenhuma | Aliados olham para o golpe forte | 1 a 1,015 na vertical | ±1° | Volta ao neutro em 900 |
| Transição de tela | Uma pasta fecha sobre a tela e abre na próxima | 700 | `calma` | Barbante solta, 80 | Batida de papel no fechamento | Sem mudança | -2 a 0° | Nova tela |
| Vitória | Chefe derrotado se senta; contrato recebe um carimbo | 2200 | `quica` | Silêncio de 300 | Carimbo treme a tela 8 px; papel picado | Carimbo 3 a 1 | 18 a -6° | Tela de vitória |
| Derrota | Contrato se rasga devagar; luzes apagam uma a uma | 2400 | `calma` | Vida racha, 300 | Última janela apaga | Sem mudança | Metades ±5° | Tela de derrota |
| Recompensas | Envelopes caem nas bandejas; o escolhido estufa, o lacre quebra e as cartas abrem em leque | 480 por queda, 900 na abertura | `cai`, `quica` | Envelope incha por 220 | Cera voa; cartas espalham a cada 80 | 1, 1,12, 1 | ±4° na queda | Cartas legíveis lado a lado |

**Regras gerais**

- Peso vem de três coisas: antecipação, pausa no contato e volta mais lenta que a ida.
- Uma ação importante por vez. Efeitos em cadeia começam 140 ms depois do anterior.
- O jogador pode acelerar em 2 vezes segurando o clique.
- Com "reduzir movimento" ativo: sem tremor, sem parallax e sem giro. Deslocamentos viram dissolvências de 120 ms.

# Parte 6: escopo do protótipo visual

Os lotes 0, 1 e 2 cobrem uma demonstração **Caçador contra Rei dos Ratos**. Shinobi e Hacker podem ser escolhidos na seleção e aparecem no retrato, mas a mão demonstrativa usa o deck do Caçador até os lotes 4 e 5 chegarem.
