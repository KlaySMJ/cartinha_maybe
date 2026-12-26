Coloque aqui os sons em `.mp3` com estes nomes e rode `npm run montar`.

| Arquivo | Quando toca |
|---|---|
| `carimbo` | Criatura sem voz própria entra em campo; vitória, enquanto não houver `vitoria` |
| `vitoria` | Vitória; a música volta 3 segundos depois |
| `caneta` | Clique em botões |
| `papel` | Você compra uma carta |
| `pasta` | Carta jogada; troca de tela |
| `teclas` | Carta copiada |
| `baque` | Dano |
| `gaveta` | Criatura morre |
| `sineta` | Encerrar turno |
| `senha` | Sua vez |
| `poder_cacador`, `poder_shinobi`, `poder_hacker` | Poder heroico de cada classe |
| `altofalante` | Poder heroico sem som próprio; avisos |
| `faca` | Arma equipada; ataque com a arma |
| `spray` | Fumaça |
| `cafe` | Cura |
| `grampo` | Bônus ou redução em criatura |
| `maquina` | Magia; tela de pagamento |
| `lampada` | Derrota |
| `musica` | Música do menu, das escolhas de cartas, da loja e das missões |
| `musica_luta` | Música das lutas |
| `musica_silverpawn` | Música da luta do Silverpawn. Outro chefe ganha a dele com `musica_` + o id dele |
| `escritorio` | Fundo antigo, usado só enquanto não houver `musica` |
| `inv_...` | Voz de cada criatura ao entrar; a lista está em `src/ui/invocacoes.js`. Sai em `dist/vozes` e só carrega na luta que usa |
| `pata` | Pata de Metal do Silverpawn |
| `bis` | Silverpawn com metade da vida |

O silêncio no começo e a diferença de volume entre os arquivos são corrigidos pelo jogo.
