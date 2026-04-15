let display = document.getElementById("display");

const somClique = new Audio();
somClique.src = "sons/mixkit-typewriter-soft-click-1125.wav";

function tocarSom() {
  somClique.pause();
  somClique.currentTime = 0;
  somClique.play().catch(() => {});
}

function adicionar(valor) {
  tocarSom();
  display.value += valor;
}

function limpar() {
  tocarSom();
  display.value = "";
}

function apagar() {
  tocarSom();
  display.value = display.value.slice(0, -1);
}

function calcular() {
  tocarSom();
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Erro";
  }
}