# Login

Login com e-mail e senha, que guarda o progresso na conta e o leva para outro aparelho. **Ligado em 30/12/2026** no projeto `guildforhire` do Firebase, na conta Google de K. Para desligar, ponha `null` em `PROJETO`, em `src/ui/lib/nuvem-config.js`: o botão some e o progresso dos aparelhos fica.

## Como o projeto foi criado (para refazer em outro)

1. Entre em https://console.firebase.google.com e crie um projeto. Pode recusar o Google Analytics. Fique no plano **Spark**, que é grátis e não pede cartão.
2. **Authentication** > Vamos começar > **E-mail/senha** > Ativar > Salvar. Deixe "Link do e-mail" desligado.
3. **Firestore Database** > Criar banco de dados > edição Standard > local `southamerica-east1` (São Paulo) > **modo de produção**. O local não pode ser trocado depois.
4. No Firestore, aba **Regras**: apague tudo, cole o conteúdo de [firestore.rules](firestore.rules) e clique em Publicar. Sem isso, nada é salvo.
5. **Configurações do projeto** (engrenagem) > Seus apps > ícone `</>` > dê um nome > Registrar. Copie o bloco `firebaseConfig`.
6. Mande esse bloco no chat ou ponha em `src/ui/lib/nuvem-config.js`, no lugar de `null`. Ele é público, não é senha. **Nunca** mande chave de "conta de serviço".
7. `npm test` e publicar `index.html` e `dist`.

Os nomes dos menus do Firebase podem mudar um pouco.

## Como funciona

- **Opcional.** Sem conta, o jogo salva só no navegador, como antes.
- **O que vai para a conta:** conquistas, prêmios, desbloqueios, Ficha da Guilda, a run e o Serviço do Dia, com a luta em andamento. Volume e velocidade ficam no aparelho.
- **Quando:** ao abrir o menu, no fim de cada luta, ao sair da aba e quando a internet volta.
- **Dois aparelhos:** totais e desbloqueios se juntam, sem contar em dobro. Duas runs em andamento: o jogo pergunta qual continuar.
- **Outra conta no mesmo aparelho:** o progresso da primeira fica guardado à parte e volta quando ela entrar.
- **Senha:** fica com o Firebase, que não a mostra nem para o dono do projeto. O jogo não guarda. "Esqueci a senha" manda um e-mail.
- **Não funciona** no arquivo aberto com dois cliques nem no artefato do claude.ai (`SITES`, em `nuvem-config.js`).

## Código

`src/ui/nuvem.js` (conta, sincronização e janelas), `src/ui/lib/junta.js` (junção, sem tela nem internet), `src/ui/lib/firebase.js` (vira `dist/nuvem.js`, que só carrega com o uso da conta), `leTudo` e `gravaTudo` em `storage.js`. Testes em `tests/nuvem.test.js`. **Campo novo na ficha precisa de uma regra em `FICHA`, em `junta.js`:** um teste cobra. Chave nova no navegador precisa entrar em `leTudo` e `gravaTudo`.
