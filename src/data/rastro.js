// Criaturas que não aparecem ao Rastrear. Listas de ids, para não depender da redação nem do idioma.
// Só funcionam com a passiva ou o baralho do chefe dono delas, ou perdem a desvantagem fora de lá (Guarda Distraído). Do Namorado Vampiro em diante, dependem do descarte, que é da E-Ghoul.
export const FORA_DO_RASTRO = new Set('fagrade ursopunk estrela_palco elfo_pe centauro urso_flechas morcego_abobora guarda_distraido guarda_noite irma_bela namorado_vampiro ex_nerd crush_zumbi ex_toxico ex_musico ex_ciumento ex_insistente ursinho_suspeito fantasma_espiao jabuti rainha_drama peixinho'.split(' '));
// Não fazem nada, ou quase nada, para quem não usa arma. Só o Shinobi as rastreia.
export const ARMA_DEMAIS = new Set('aprendiz ferreira clone_malfeito sapo_burocrata discipulo raposa afiador cosplay colecionadora malabarista rival bigorna_estima cao_busca baiacu garcom sushiman tartaruga origami batedora_carteiras mestre_woo fadinha guardiao_pedra armeiro cavaleiro_javali'.split(' '));
