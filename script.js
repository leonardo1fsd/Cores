// Classe principal do jogo
class Game {
  constructor() {
    this.optionsCount = 4; // Número de opções de cores
    this.colors = []; // Array para armazenar as cores
    this.correctColor = null; // Cor correta para adivinhar
    this.score = 0; // Pontuação
    this.round = 1; // Rodada
  }

  // Método para gerar uma cor aleatória em hexadecimal
  generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Método para começar uma nova rodada
  startNewRound() {
    this.colors = []; // Limpa as cores anteriores
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor()); // Gera cores aleatórias
    }
    this.correctColor = this.colors[Math.floor(Math.random() * this.optionsCount)]; // Escolhe uma cor aleatória como correta
  }
}

// Selecionando os elementos do HTML
const colorCode = document.getElementById("color-code");
const options = document.getElementById("options-container");
const score = document.getElementById("score");
const round = document.getElementById("round");
const feedback = document.getElementById("feedback-message");
const nextButton = document.getElementById("reset-button");

// Função para renderizar o jogo na tela
function renderGame(game) {
  // Atualiza o placar e a rodada
  score.textContent = game.score;
  round.textContent = game.round;

  // Exibe o código da cor correta
  colorCode.textContent = game.correctColor;

  // Limpa as opções anteriores
  options.innerHTML = '';

  // Exibe as opções de cor
  game.colors.forEach(cor => {
    const div = document.createElement("div");
    div.className = "color-option";
    div.style.backgroundColor = cor;
    div.dataset.color = cor;  // Armazena a cor no dataset
    options.appendChild(div);
  });
}

// Lógica do clique nas opções de cor
options.addEventListener("click", (e) => {
  const selectedColor = e.target.dataset.color;
  if (!selectedColor) return;

  // Exibe se o usuário acertou ou errou
  if (selectedColor === game.correctColor) {
    feedback.textContent = "✅ Correto!";
    game.score++;
  } else {
    feedback.textContent = "❌ Errado!";
    e.target.classList.add("wrong");
  }

  // Desabilita os cliques após a escolha
  document.querySelectorAll(".color-option").forEach(div => {
    div.style.pointerEvents = "none";
  });

  // Exibe o botão de próxima rodada
  nextButton.classList.add("visible");
});

// Lógica do botão "Próxima Rodada"
nextButton.addEventListener("click", () => {
  game.round++;  // Incrementa a rodada
  game.startNewRound();  // Gera novas cores
  renderGame(game);  // Atualiza a tela
  feedback.textContent = "";  // Limpa a mensagem de feedback
  nextButton.classList.remove("visible");  // Esconde o botão novamente
});

// Inicializa o jogo
const game = new Game();
game.startNewRound();
renderGame(game);
