const tipoBox = document.getElementById("tipoBox");
const jogarBtn = document.getElementById("jogarBtn");
const mushBox = document.getElementById("mushBox");
const ipDisplay = document.getElementById("ipDisplay");

jogarBtn.addEventListener("click", () => {
  mushBox.classList.add("hidde");

  setTimeout(() => {
    tipoBox.style.display = "block";
  }, 500);
});

function escolher(tipo) {
  let ip = "";

  if(tipo === "Hardcore") {
    ip = "codehard.aternos.me";
  } else if(tipo === "Sobrevivência") {
    ip = "Kinght.aternos.me";
  }

  // Mostra o IP dentro da própria caixa, não some
  ipDisplay.textContent = `IP: ${ip}`;
}
