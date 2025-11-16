let score = 0; // امتیاز اولیه

function updateScore() {
  document.getElementById("score").innerHTML = `امتیاز: ${score}`;
}

function randomDecimal() {
  return (Math.random() * 10).toFixed(2);
}

function generateQuestion() {
  const a = parseFloat(randomDecimal());
  const b = parseFloat(randomDecimal());
  const ops = ["+", "-", "×", "÷"];
  const op = ops[Math.floor(Math.random() * ops.length)];

  let correct;

  switch (op) {
    case "+": correct = +(a + b).toFixed(2); break;
    case "-": correct = +(a - b).toFixed(2); break;
    case "×": correct = +(a * b).toFixed(2); break;
    case "÷":
      const safeB = b === 0 ? 1 : b;
      correct = +(a / safeB).toFixed(2);
      break;
  }

  let wrong = +(correct + (Math.random() * 2 - 1)).toFixed(2);
  if (wrong === correct) wrong += 0.5;

  return {
    text: `${a}  ${op}  ${b}`,
    correct,
    wrong
  };
}

function newRound() {
  const q = generateQuestion();

  document.getElementById("question").innerHTML =
    `<h2>${q.text}</h2>`;

  let answers = [q.correct, q.wrong].sort(() => Math.random() - 0.5);

  document.getElementById("buttons").innerHTML = `
    <button class="btn" onclick="check(${q.correct}, ${answers[0]})">${answers[0]}</button>
    <button class="btn" onclick="check(${q.correct}, ${answers[1]})">${answers[1]}</button>
  `;
}

function check(correct, selected) {
  const result = document.getElementById("result");

  if (selected === correct) {
    score++;
    result.innerHTML = "آفرین! ✔️";
    result.style.color = "green";
  } else {
    score--;
    result.innerHTML = "اشتباهه ❌";
    result.style.color = "red";
  }

  updateScore();

  setTimeout(() => {
    result.innerHTML = "";
    newRound();
  }, 1000);
}

updateScore();
newRound();
