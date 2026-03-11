const words = [
  "serendipity", "luminous", "cascade", "ephemeral", "velvet",
  "aurora", "crimson", "wander", "zenith", "flicker",
  "meadow", "vivid", "eclipse", "harmony", "drift",
  "ember", "crystal", "twilight", "breeze", "radiant",
  "whisper", "cobalt", "ember", "mosaic", "jubilee",
  "solstice", "quartz", "nimbus", "fable", "prism",
  "starling", "coral", "lullaby", "thistle", "saffron",
  "mirage", "opal", "reverie", "zephyr", "cypress",
  "lantern", "plume", "clover", "summit", "fjord",
  "maple", "glacier", "nebula", "ivory", "tempest"
];

const wordDisplay = document.getElementById("word-display");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const toast = document.getElementById("toast");

function getRandomWord() {
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}

wordDisplay.textContent = getRandomWord();

generateBtn.addEventListener("click", () => {
  wordDisplay.textContent = getRandomWord();
});

copyBtn.addEventListener("click", () => {
  const word = wordDisplay.textContent;
  if (!word) return;

  navigator.clipboard.writeText(word).then(() => {
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 1500);
  });
});
