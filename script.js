const drawButton = document.getElementById("draw-button");
const numbersContainer = document.getElementById("numbers");

function generateLottoNumbers() {
  const picked = new Set();

  while (picked.size < 6) {
    const number = Math.floor(Math.random() * 45) + 1;
    picked.add(number);
  }

  return [...picked].sort((a, b) => a - b);
}

function getBallClass(number) {
  if (number <= 10) return "ball ball--yellow";
  if (number <= 20) return "ball ball--blue";
  if (number <= 30) return "ball ball--red";
  if (number <= 40) return "ball ball--gray";
  return "ball ball--green";
}

function renderNumbers() {
  const numbers = generateLottoNumbers();
  numbersContainer.innerHTML = "";

  numbers.forEach((number) => {
    const ball = document.createElement("div");
    ball.className = getBallClass(number);
    ball.textContent = number;
    numbersContainer.append(ball);
  });
}

drawButton.addEventListener("click", renderNumbers);
renderNumbers();
