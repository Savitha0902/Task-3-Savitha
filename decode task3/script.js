// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Counter
let count = 0;

function increase() {
  count++;
  document.getElementById("count").innerText = count;
}

function decrease() {
  count--;
  document.getElementById("count").innerText = count;
}

// Show/Hide Text
function toggleText() {
  const text = document.getElementById("text");
  text.style.display = text.style.display === "none" ? "block" : "none";
}

// Live Input Display
const input = document.getElementById("nameInput");
const output = document.getElementById("output");

input.addEventListener("input", () => {
  output.innerText = "Hello, " + input.value + "!";
});