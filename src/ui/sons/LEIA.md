Coloque aqui os sons em `.mp3` com estes nomes e rode `npm run montar`.

| Arquivo | Quando toca |
|---|---|
| `carimbo` | Criatura sem voz própria entra em campo |
| `vitoria` | Vitória; a música volta 3 segundos depois |
| `derrota` | Sem uso: K preferiu a `lampada` |
| `caneta` | Clique em botões |
| `papel` | Você compra uma carta |
| `pasta` | Carta jogada; troca de tela |
| `teclas` | Carta copiada |
| `baque` | Todo dano |
| `dano_forte` | Sem uso: K preferiu o `baque` |
| `dano_heroi` | Sem uso: K não gostou |
| `bloqueio` | Dano bloqueado |
| `golpe_arma` | Ataque com a arma |
| `flecha` | Cada flecha disparada |
| `gaveta` | Criatura morre |
| `sineta` | Encerrar turno |
| `senha` | Sua vez |
| `poder_cacador`, `poder_shinobi`, `poder_hacker` | Poder heroico de cada classe |
| `altofalante` | Poder heroico sem som próprio; avisos |
| `faca` | Arma equipada |
| `spray` | Fumaça; Veneno aplicado |
| `cafe` | Cura |
| `grampo` | Bônus em criatura; estresse do Cavaleiro |
| `reducao` | Redução em criatura |
| `magia_cacador`, `magia_shinobi`, `magia_hacker` | Magia jogada por cada classe; a do Caçador também na captura |
| `magia_inimigo` | Magia dos inimigos |
| `chefe_medusa`, `petrificar` | Medusa tira os óculos; alvo vira pedra |
| `chefe_flautista` | Flautista leva uma criatura |
| `chefe_semcabeca` | Cavaleiro perde a cabeça |
| `chefe_paladino` | Olhem pra Mim! |
| `chefe_feiticeira` | Feiticeira sorteia uma magia |
| `chefe_rodolf` | Rodolf rouba uma carta; a coroa racha |
| `chefe_javali` | Rodolf se levanta como javali |
| `chefe_lince` | Lince acha um item no baú |
| `chefe_cobra`, `bote` | Cobra se esconde no barril; dá o bote |
| `alarme`, `mina` | Alarme do quartel; mina que explode |
| `compra` | Compra na loja |
| `maquina` | Telas de recompensa |
| `lampada` | Derrota |
| `especial` | Ainda não existe: entrada de carta especial. Sem ele, toca a magia da classe |
| `musica` | Música do menu, da derrota e do fim da run |
| `musica_escolhas` | Música das escolhas: herói, baralho, missão, cartas e passivas |
| `musica_ratos`, `musica_lobo`, `musica_slime` | Temas dos chefes da rodada 1 |
| `musica_goblins`, `musica_esqueletos`, `musica_cogumelo` | Temas dos chefes da rodada 2 |
| `musica_bruxa`, `musica_troll`, `musica_alfa` | Temas dos chefes da rodada 3 |
| `musica_mimico`, `musica_disco`, `musica_vampiro` | Temas dos chefes da rodada 4 |
| `musica_medusa`, `musica_flautista`, `musica_semcabeca` | Temas dos chefes da rodada 6 |
| `musica_paladino`, `musica_feiticeira`, `musica_arqueira` | Temas dos chefes da rodada 7 |
| `musica_lince`, `musica_cobra` | Temas dos chefes da rodada 8 |
| `musica_contrario`, `musica_blabla` | Temas dos chefes da rodada 9 |
| `musica_loja` | Música da loja |
| `musica_final` | Música da luta da última rodada, seja qual for o chefe |
| `musica_luta` | Música das lutas |
| `musica_silverpawn` | Música da luta do Silverpawn. Outro chefe ganha a dele com `musica_` + o id dele |
| `musica_rodolf` | Primeira fase do Rodolf |
| `musica_javali` | Segunda fase do Rodolf: entra quando ele se levanta |
| `escritorio` | Fundo antigo, usado só enquanto não houver `musica` |
| `inv_...` | Voz de cada criatura ao entrar; a lista está em `src/ui/invocacoes.js`. Sai em `dist/vozes` e só carrega na luta que usa |
| `pata` | Pata de Metal do Silverpawn |
| `bis` | Silverpawn com metade da vida |

O silêncio no começo e a diferença de volume entre os arquivos são corrigidos pelo jogo.

**Sinetas do Balcão:** algumas trocam o som de encerrar o turno por outro que já existe na pasta (`baixo`, `pombo`, `papel`, `altofalante`, `carimbo`, `teclas`). A escolha está no prêmio da conquista, em `src/data/conquistas.js`. **Volumes:** `VOL` acerta cada som; os controles do jogador (Ajustes) multiplicam a música e os efeitos por cima.
