const card = document.getElementById("card");
const back = document.getElementById("back");
const score = document.getElementById("score");
let deck = [], current = null, flipped = false;
let stats = JSON.parse(localStorage.getItem("fc-kz") || '{"knew":0,"again":0}');

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function next() {
  if (!deck.length) deck = shuffle(CARDS.slice());
  current = deck.pop();
  flipped = false;
  card.textContent = current.kk;
  back.textContent = "";
  updateScore();
}

function updateScore() {
  score.textContent = `knew: ${stats.knew} · again: ${stats.again}`;
}

card.addEventListener("click", () => {
  flipped = !flipped;
  back.textContent = flipped ? `${current.ru} · ${current.en}` : "";
});

function mark(kind) {
  stats[kind]++;
  localStorage.setItem("fc-kz", JSON.stringify(stats));
  next();
}

document.getElementById("knew").addEventListener("click", () => mark("knew"));
document.getElementById("again").addEventListener("click", () => mark("again"));

next();
