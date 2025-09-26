import Peaje from "./peaje.js";

const peaje = new Peaje();
let peajeAbierto = false;

const txtCarros = document.querySelector("#txtCarros");
const txtBuses = document.querySelector("#txtBuses");
const txtMulas = document.querySelector("#txtMulas");
const txtTotal = document.querySelector("#txtTotal");

function actualizarPantalla() {
  txtCarros.value = peaje.autos;
  txtBuses.value = peaje.buses;
  txtMulas.value = peaje.camiones;
  txtTotal.value = "$" + peaje.total;
}

document.querySelector("#btnCarro").addEventListener("click", () => {
  if (peajeAbierto) {
    peaje.registrarAuto();
    actualizarPantalla();
  }
});

document.querySelector("#btnBus").addEventListener("click", () => {
  if (peajeAbierto) {
    peaje.registrarBus();
    actualizarPantalla();
  }
});

document.querySelector("#btnMula").addEventListener("click", () => {
  if (peajeAbierto) {
    peaje.registrarCamion();
    actualizarPantalla();
  }
});

document.querySelector("#btnAbrir").addEventListener("click", () => {
  peajeAbierto = true;
  peaje.reiniciar(); // reinicia los valores
  actualizarPantalla();
});

document.querySelector("#btnCerrar").addEventListener("click", () => {
  peajeAbierto = false;

  const porcentajes = peaje.calcularPorcentajes();
  const masFrecuente = peaje.vehiculoMasFrecuente();
  const menosFrecuente = peaje.vehiculoMenosFrecuente();

  alert(
    `Peaje cerrado.\n` +
    `Total recaudado: $${peaje.total}\n\n` +
    `Porcentajes:\n` +
    `Autos: ${porcentajes.autos}%\n` +
    `Buses: ${porcentajes.buses}%\n` +
    `Camiones: ${porcentajes.camiones}%\n\n` +
    `Vehículo más frecuente: ${masFrecuente}\n` +
    `Vehículo menos frecuente: ${menosFrecuente}`
  );
  peaje.reiniciar();
  actualizarPantalla();
  
});

function actualizarReloj() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");
  document.querySelector("#reloj").textContent = `${horas}:${minutos}`;
}
setInterval(actualizarReloj, 1000);