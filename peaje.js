export default class Peaje {
  constructor() {
    this.autos = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
  }

  reiniciar() {
    this.autos = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
  }

  registrarAuto() {
    this.autos++;
    this.total += 5000;
  }

  registrarBus() {
    this.buses++;
    this.total += 10000;
  }

  registrarCamion() {
    this.camiones++;
    this.total += 15000;
  }

  calcularPorcentajes() {
    const totalVehiculos = this.autos + this.buses + this.camiones;
    if (totalVehiculos === 0) {
      return { autos: 0, buses: 0, camiones: 0 };
    }
    return {
      autos: ((this.autos / totalVehiculos) * 100).toFixed(2),
      buses: ((this.buses / totalVehiculos) * 100).toFixed(2),
      camiones: ((this.camiones / totalVehiculos) * 100).toFixed(2),
    };
  }

  vehiculoMasFrecuente() {
    const max = Math.max(this.autos, this.buses, this.camiones);
    if (max === 0) return "Ninguno";
    if (max === this.autos) return "Automóviles";
    if (max === this.buses) return "Buses";
    if (max === this.camiones) return "Camiones";
  }

  vehiculoMenosFrecuente() {
    const totalVehiculos = this.autos + this.buses + this.camiones;
    if (totalVehiculos === 0) return "Ninguno";

    const min = Math.min(this.autos, this.buses, this.camiones);

    if (min === this.autos) return "Automóviles";
    if (min === this.buses) return "Buses";
    if (min === this.camiones) return "Camiones";
  }
}