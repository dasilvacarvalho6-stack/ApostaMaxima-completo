
document.addEventListener("DOMContentLoaded", function () {
  const gamesList = document.getElementById("games-list");
  const selectedBets = document.getElementById("selected-bets");
  const stakeInput = document.getElementById("stake");
  const codigoPagamento = document.getElementById("codigo-pagamento");

  const games = [
    {
      id: 1,
      time1: "Flamengo",
      time2: "Palmeiras",
      mercados: {
        "1x2": { "1": 2.1, "X": 3.3, "2": 2.8 },
        "Dupla Chance": { "1X": 1.4, "X2": 1.5, "12": 1.3 },
      },
    },
    {
      id: 2,
      time1: "Grêmio",
      time2: "Internacional",
      mercados: {
        "1x2": { "1": 2.5, "X": 3.1, "2": 2.9 },
        "Ambas Marcam": { "Sim": 1.8, "Não": 2.0 },
      },
    },
  ];

  const apostasSelecionadas = [];

  games.forEach((jogo) => {
    const div = document.createElement("div");
    div.className = "jogo";
    div.innerHTML = \`<h3>\${jogo.time1} x \${jogo.time2}</h3>\`;
    for (let mercado in jogo.mercados) {
      const mercadoDiv = document.createElement("div");
      mercadoDiv.innerHTML = \`<strong>\${mercado}</strong>\`;
      for (let op in jogo.mercados[mercado]) {
        const btn = document.createElement("button");
        btn.textContent = \`\${op} (\${jogo.mercados[mercado][op]})\`;
        btn.onclick = () => {
          apostasSelecionadas.push({
            jogo: \`\${jogo.time1} x \${jogo.time2}\`,
            mercado: mercado,
            selecao: op,
            odd: jogo.mercados[mercado][op],
          });
          renderizarBoletim();
        };
        mercadoDiv.appendChild(btn);
      }
      div.appendChild(mercadoDiv);
    }
    gamesList.appendChild(div);
  });

  function renderizarBoletim() {
    selectedBets.innerHTML = "";
    let totalOdd = 1;
    apostasSelecionadas.forEach((aposta) => {
      totalOdd *= aposta.odd;
      selectedBets.innerHTML += \`<p>\${aposta.jogo} - \${aposta.mercado}: \${aposta.selecao} (\${aposta.odd})</p>\`;
    });
    selectedBets.innerHTML += \`<p><strong>Odd Total:</strong> \${totalOdd.toFixed(2)}</p>\`;
  }

  window.finalizarAposta = function () {
    const valor = parseFloat(stakeInput.value);
    if (isNaN(valor) || valor <= 0) {
      alert("Informe um valor válido para a aposta.");
      return;
    }
    const oddTotal = apostasSelecionadas.reduce((acc, aposta) => acc * aposta.odd, 1);
    const retorno = valor * oddTotal;
    const codigo = Math.random().toString(36).substr(2, 8).toUpperCase();
    codigoPagamento.style.display = "block";
    codigoPagamento.innerHTML = \`
      <h3>Aposta Finalizada</h3>
      <p><strong>Retorno Potencial:</strong> R$ \${retorno.toFixed(2)}</p>
      <p><strong>Código para pagamento:</strong> \${codigo}</p>
      <p>Envie esse código para o cambista ou pague via Pix</p>
    \`;
  };
});
