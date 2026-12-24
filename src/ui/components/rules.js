import { KEYWORDS } from '../../data/keywords.js';
export const rulesHTML = () => `<div class="rules">
  <ul>
    <li>Vence quem zerar a vida do oponente. Sua mana sobe 1 por turno, até 7.</li>
    <li><b>O herói só pode ser atacado se não houver criaturas no lado dele.</b> Magias ignoram isso. Com a mesa dele vazia, um clique na sua criatura já ataca.</li>
    <li>Cada lado tem 3 espaços. Criaturas esperam um turno para atacar.</li>
    <li>A mão tem limite de 7 cartas. As que passarem vão para o descarte.</li>
    <li>Com o deck vazio, você compra Quebra-Galhos 1/1. Quem comprar 5 perde.</li>
  </ul>
  <h3>Palavras-chave</h3><dl>${Object.entries(KEYWORDS).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
  <h3>Controles</h3><p>Clique ou arraste. Ao jogar uma criatura, escolha a coluna: ela fica nesse lugar até morrer. Magias sem alvo são usadas com um clique, ou arrastando para fora da mão. <b>Esc</b> ou botão direito cancela, <b>E</b> encerra o turno.</p>
</div>`;
