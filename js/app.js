const scoreSelect = document.querySelector("#playTo");
const resetButton = document.querySelector("#resetButton");
const playersList = document.querySelector("#playersList");
const playerID1 = document.querySelector("#playerID1");
const playerID2 = document.querySelector("#playerID2");
const addBtn = document.querySelector("#addBtn");

const playersName = [];
let winningScore = 5;
let isGameOver = false;

const p1 = {
  score: 0,
  display: document.querySelector("#p1Display"),
  button: document.querySelector("#p1Button")
};

const p2 = {
  score: 0,
  display: document.querySelector("#p2Display"),
  button: document.querySelector("#p2Button")
};

function updateScores(player, opponent) {
  if (!isGameOver) {
    player.score++;
    if (player.score === winningScore) {
      isGameOver = true;
      player.display.classList.add("has-text-success");
      opponent.display.classList.add("has-text-danger");
      player.button.disabled = true;
      opponent.button.disabled = true;
    }
    player.display.textContent = player.score;
  }
}

function reset() {
  isGameOver = false;
  for (let p of [p1, p2]) {
    p.score = 0;
    p.display.textContent = 0;
    p.display.classList.remove("has-text-success", "has-text-danger");
    p.button.disabled = false;
  }
}

addBtn.addEventListener("click", () => {
  if (playerID1.value.trim() && playerID2.value.trim()) {
    playersName.push({
      playerOne: playerID1.value.trim(),
      playerTwo: playerID2.value.trim()
    });
    console.log(playersName);

    const li = document.createElement("li");
    const versusSpan = document.createElement("span");
    versusSpan.textContent = "VS";
    versusSpan.className = "has-text-danger has-text-weight-bold";

    li.append(playerID1.value.trim() + " ");
    li.append(versusSpan);
    li.append(" " + playerID2.value.trim());
    playersList.appendChild(li);

    playerID1.value = "";
    playerID2.value = "";
  } else {
    alert("Please enter both player names");
  }
});

playerID1.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

playerID2.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

p1.button.addEventListener("click", () => {
  updateScores(p1, p2);
});

p2.button.addEventListener("click", () => {
  updateScores(p2, p1);
});

scoreSelect.addEventListener("change", function () {
  winningScore = parseInt(this.value);
  reset();
});

resetButton.addEventListener("click", reset);






