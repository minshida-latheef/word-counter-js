const textInput = document.getElementById("text-input");
const wordCountEl = document.getElementById("word-count");
const charCountEl = document.getElementById("char-count");
const sentenceCountEl = document.getElementById("sentence-count");
const paraCountEl = document.getElementById("para-count");
const readTimeEl = document.getElementById("read-time");
const copyBtn = document.getElementById("copy-btn");
const clearBtn = document.getElementById("clear-btn");

function analyzeText() {
  const text = textInput.value;

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
    : 0;
  const paragraphs = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim().length > 0).length
    : 0;

  const minutes = Math.ceil(words / 200);

  wordCountEl.textContent = words;
  charCountEl.textContent = chars;
  sentenceCountEl.textContent = sentences;
  paraCountEl.textContent = paragraphs;
  readTimeEl.textContent = `${minutes} min read`;
}

textInput.addEventListener("input", analyzeText);

copyBtn.addEventListener("click", () => {
  if (!textInput.value) return;
  navigator.clipboard.writeText(textInput.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy Text"), 1500);
});

clearBtn.addEventListener("click", () => {
  textInput.value = "";
  analyzeText();
  textInput.focus();
});
