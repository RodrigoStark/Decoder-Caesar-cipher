const textoInput = document.getElementById("texto");
const shiftInput = document.getElementById("shift");
const resultadoArea = document.getElementById("resultado");
const container = document.getElementById("container");
const overlay = document.getElementById("overlay");
const glitchBg = document.getElementById("glitchBg");
const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

let matrixInterval = null;
let glitchInterval = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
const fontSize = 16;
let drops = [];

function initMatrix() {
  const columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
}

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff7a18";
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
      drops[i] = 0;
    }

    drops[i] += 0.6;
  }
}

document.getElementById("btnCodificar")
  .addEventListener("click", () => processar(true));

document.getElementById("btnDecodificar")
  .addEventListener("click", () => processar(false));

function processar(codificar) {
  iniciarEfeito();

  setTimeout(() => {
    const texto = textoInput.value;
    let shift = parseInt(shiftInput.value);
    let resultado = "";

    if (!codificar) shift = -shift;

    for (let i = 0; i < texto.length; i++) {
      const char = texto[i];

      if (char.match(/[a-z]/i)) {
        const code = texto.charCodeAt(i);
        const base = (code >= 65 && code <= 90) ? 65 : 97;
        const novo =
          ((code - base + shift) % 26 + 26) % 26 + base;

        resultado += String.fromCharCode(novo);
      } else {
        resultado += char;
      }
    }

    resultadoArea.value = resultado;
    finalizarEfeito();
  }, 350);
}

function iniciarEfeito() {
  overlay.classList.add("active");
  canvas.classList.add("active");
  glitchBg.classList.add("active");
  container.classList.add("animate");

  initMatrix();

  matrixInterval = setInterval(drawMatrix, 80);

  glitchInterval = setInterval(() => {
    glitchBg.style.transform = `
      translate(${Math.random() * 20 - 10}px,
                ${Math.random() * 20 - 10}px)
      skew(${Math.random() * 2 - 1}deg)
    `;
  }, 80);
}

function finalizarEfeito() {
  setTimeout(() => {
    overlay.classList.remove("active");
    canvas.classList.remove("active");
    glitchBg.classList.remove("active");
    container.classList.remove("animate");

    clearInterval(matrixInterval);
    clearInterval(glitchInterval);

    matrixInterval = null;
    glitchInterval = null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    glitchBg.style.transform = "none";
  }, 500);
}
