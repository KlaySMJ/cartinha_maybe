// Conversa com o Firebase. Vira um arquivo à parte (dist/nuvem.js), que só carrega quando o jogador usa a conta.
import { initializeApp } from 'firebase/app';
import { browserLocalPersistence, createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, reauthenticateWithCredential, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { deleteDoc, doc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore/lite';

window.NUVEM = (config, idioma) => {
  const app = initializeApp(config), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  const db = getFirestore(app), lugar = () => doc(db, 'jogadores', auth.currentUser.uid);
  auth.languageCode = idioma; // idioma do e-mail de senha nova
  return {
    vigia: f => onAuthStateChanged(auth, u => f(u && { uid: u.uid, nome: u.email })),
    entra: (email, senha) => signInWithEmailAndPassword(auth, email, senha),
    cria: (email, senha) => createUserWithEmailAndPassword(auth, email, senha),
    esqueci: email => sendPasswordResetEmail(auth, email),
    sai: () => signOut(auth),
    // Lê e grava de uma vez: se outro aparelho gravar no meio, muda() roda de novo com o progresso novo. Sem retorno, não grava.
    troca: muda => runTransaction(db, async t => {
      const s = await t.get(lugar()), dados = muda(s.exists() ? JSON.parse(s.data().dados) : null);
      if (dados) t.set(lugar(), { v: 1, dados: JSON.stringify(dados), em: serverTimestamp() });
    }),
    // A senha confirma que é o dono pedindo.
    async apaga(senha) { await reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, senha)); await deleteDoc(lugar()); await deleteUser(auth.currentUser); },
  };
};
