let carros = 0, buses = 0, mulas = 0, total = 0;
let peajeAbierto = false;

const txtCarros = document.querySelector("#txtCarros");
const txtBuses = document.querySelector("#txtBuses");
const txtMulas = document.querySelector("#txtMulas");
const txtTotal = document.querySelector("#txtTotal");

function actualizarPantalla() {
  txtCarros.value = carros;
  txtBuses.value = buses;
  txtMulas.value = mulas;
  txtTotal.value = "$" + total;
}

document.querySelector("#btnCarro").addEventListener("click", () => {
  if (peajeAbierto) { carros++; total += 5000; actualizarPantalla(); }
});

document.querySelector("#btnBus").addEventListener("click", () => {
  if (peajeAbierto) { buses++; total += 10000; actualizarPantalla(); }
});

document.querySelector("#btnMula").addEventListener("click", () => {
  if (peajeAbierto) { mulas++; total += 15000; actualizarPantalla(); }
});

document.querySelector("#btnAbrir").addEventListener("click", () => {
  peajeAbierto = true;
  carros = buses = mulas = total = 0;
  actualizarPantalla();
});

document.querySelector("#btnCerrar").addEventListener("click", () => {
  peajeAbierto = false;
  alert("Peaje cerrado. Total recaudado: $" + total);
});

function actualizarReloj() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");
  document.querySelector("#reloj").textContent = `${horas}:${minutos}`;
}
setInterval(actualizarReloj, 1000);