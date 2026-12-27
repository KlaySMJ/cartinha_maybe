// Devolve o desenho de uma carta, herói ou passiva. Sem desenho, usa o emoji da definição.
import { abobora } from './characters/abobora.js';
import { arqueira } from './characters/arqueira.js';
import { blablaArte } from './characters/blabla.js';
import { brejo } from './characters/brejo.js';
import { cacador } from './characters/cacador.js';
import { cacadorRecompensas } from './characters/cacador_recompensas.js';
import { cogumelos } from './characters/cogumelos.js';
import { esqueletos } from './characters/esqueletos.js';
import { goblins } from './characters/goblins.js';
import { grupos } from './characters/grupos.js';
import { hacker } from './characters/hacker.js';
import { gosmas } from './characters/gosmas.js';
import { cobraArte } from './characters/cobra.js';
import { contrarioArte } from './characters/contrario.js';
import { linceArte } from './characters/lince.js';
import { lobos } from './characters/lobos.js';
import { compra } from './characters/compra.js';
import { descobertasArte } from './characters/descobertas.js';
import { disco } from './characters/disco.js';
import { especiais } from './characters/especiais.js';
import { loja } from './characters/loja.js';
import { medusa } from './characters/medusa.js';
import { mimico } from './characters/mimico.js';
import { neutras } from './characters/neutras.js';
import { paladino } from './characters/paladino.js';
import { novosArte } from './characters/novos.js';
import { passivas } from './characters/passivas.js';
import { passivasBoss } from './characters/passivas_boss.js';
import { feiticeira } from './characters/feiticeira.js';
import { flautista } from './characters/flautista.js';
import { ratos } from './characters/ratos.js';
import { shinobi } from './characters/shinobi.js';
import { silverpawn } from './characters/silverpawn.js';
import { trolls } from './characters/trolls.js';
import { vampiro } from './characters/vampiro.js';

const ART = { ...cacador, ...cacadorRecompensas, ...neutras, ...ratos, ...lobos, ...gosmas, ...goblins, ...esqueletos, ...cogumelos, ...brejo, ...trolls, ...passivas, ...shinobi, ...hacker, ...mimico, ...disco, ...vampiro, ...silverpawn, ...especiais, ...medusa, ...flautista, ...abobora, ...passivasBoss, ...compra, ...paladino, ...feiticeira, ...arqueira, ...loja, ...grupos, ...linceArte, ...cobraArte, ...contrarioArte, ...blablaArte, ...novosArte, ...descobertasArte,
  heroi_provisorio: blablaArte.dragao_frase }; // boss provisório da rodada 10: desenho emprestado
export const portrait = (id, icon) => ART[id]?.() ?? `<span class="emoji">${icon}</span>`;
export const heroPortrait = (id, icon) => portrait('heroi_' + id, icon);
export const drawn = () => Object.keys(ART);
