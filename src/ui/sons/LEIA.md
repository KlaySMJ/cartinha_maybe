Coloque aqui os sons em `.mp3` com estes nomes e rode `npm run montar`.

| Arquivo | Quando toca |
|---|---|
| `carimbo` | Criatura sem voz própria entra em campo |
| `vitoria`, `derrota` | Fim da luta; a música volta 3 segundos depois |
| `caneta` | Clique em botões |
| `papel` | Você compra uma carta |
| `pasta` | Carta jogada; troca de tela |
| `teclas` | Carta copiada |
| `baque` | Dano comum |
| `dano_forte` | Dano maior que 3 |
| `dano_heroi` | Dano no seu herói |
| `bloqueio` | Dano bloqueado |
| `golpe_arma` | Ataque com a arma |
| `flecha` | Cada flecha disparada |
| `gaveta` | Criatura morre |
| `sineta` | Encerrar turno |
| `senha` | Sua vez |
| `poder_cacador`, `poder_shinobi`, `poder_hacker` | Poder heroico de cada classe |
| `altofalante` | Poder heroico sem som próprio; avisos |
| `faca` | Arma equipada |
| `spray` | Fumaça |
| `cafe` | Cura |
| `grampo` | Bônus em criatura; estresse do Cavaleiro |
| `reducao` | Redução em criatura |
| `magia_cacador`, `magia_shinobi`, `magia_hacker` | Magia jogada por cada classe |
| `magia_inimigo` | Magia dos inimigos |
| `chefe_medusa`, `petrificar` | Medusa tira os óculos; alvo vira pedra |
| `chefe_flautista` | Flautista leva uma criatura |
| `chefe_semcabeca` | Cavaleiro perde a cabeça |
| `chefe_paladino` | Olhem pra Mim! |
| `chefe_feiticeira` | Feiticeira sorteia uma magia |
| `chefe_lince` | Lince acha um item no baú |
| `chefe_cobra`, `bote` | Cobra se esconde no barril; dá o bote |
| `alarme`, `mina` | Alarme do quartel; mina que explode |
| `compra` | Compra na loja |
| `maquina` | Telas de recompensa |
| `lampada` | Sem uso desde que `derrota` entrou |
| `musica` | Música do menu, das escolhas de cartas, da loja e das missões |
| `musica_luta` | Música das lutas |
| `musica_silverpawn` | Música da luta do Silverpawn. Outro chefe ganha a dele com `musica_` + o id dele |
| `escritorio` | Fundo antigo, usado só enquanto não houver `musica` |
| `inv_...` | Voz de cada criatura ao entrar; a lista está em `src/ui/invocacoes.js`. Sai em `dist/vozes` e só carrega na luta que usa |
| `pata` | Pata de Metal do Silverpawn |
| `bis` | Silverpawn com metade da vida |

O silêncio no começo e a diferença de volume entre os arquivos são corrigidos pelo jogo.
