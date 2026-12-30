// O que o jogador já pode encontrar. x: a run ou a luta, com novas (segundo baralho liberado) e terceiras (terceiro). d: carta ou passiva.
//   inicial:  carta do segundo ou do terceiro baralho inicial. terceiro: carta ou passiva que chega com o terceiro baralho.
// O tipo exclusivo de cada baralho (o quinto e o sexto da classe) é conferido por tipoLiberado.
export const liberada = (x, d) => (d.terceiro ? !!x.terceiras : !d.inicial || !!x.novas);
export const tipoLiberado = (x, C, arch) => (arch === C.novo?.arch ? !!x.novas : arch !== C.terceiro?.tipoNovo || !!x.terceiras);
