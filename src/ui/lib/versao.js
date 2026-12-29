// Mantém o jogo na versão publicada. `npm run montar` grava a versão em dist/versao.json e no ?v= dos arquivos do index.html.
// Aberto com dois cliques, sem internet ou sem dist/versao.json, nada acontece.
const minha = new URL(document.currentScript?.src || location.href).searchParams.get('v'), KEY = 'guild-for-hire.versao';
let vendo = false;
// Recarrega a página se houver versão nova. `pode` confere, na hora de recarregar, se o jogador ainda está no menu.
export async function atualiza(pode) {
  if (vendo || !minha || !location.protocol.startsWith('http')) return; vendo = true;
  try {
    const r = await fetch('dist/versao.json', { cache: 'no-store' }); if (!r.ok) return;
    const { v } = await r.json(); if (!v || v === minha || sessionStorage.getItem(KEY) === v) return;
    await fetch(location.href, { cache: 'reload' }); // troca o index.html guardado pelo navegador
    if (!pode()) return;
    sessionStorage.setItem(KEY, v); // uma tentativa por versão, para nunca recarregar sem parar
    location.reload();
  } catch { /* sem internet ou sem permissão: segue na versão atual */ } finally { vendo = false; }
}
