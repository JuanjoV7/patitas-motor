const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", descripcion: `agregar ${atencion.motivo}`, mascota: mascota, atencion: atencion });
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (historial === undefined) return null;


    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual.dato;
      actual = actual.siguiente;
    }
    if (actual === null) return null;

    const atencion = historial.eliminar(condicion);
    this.pilaDeshacer.apilar({ tipo: "eliminar", descripcion: `eliminar ${atencion.motivo}`, mascota: mascota, atencion: atencion, anterior: anterior });
    this.pilaRehacer = new Pila();
    return atencion;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) return null;
    const historial = this.registro.historiales.get(accion.mascota);
    if (accion.tipo === "agregar") {
      historial.eliminar(a => a === accion.atencion);
    } else if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe(a => a === accion.anterior, accion.atencion);
    }
    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) return null;
    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      this.registro.historiales.get(accion.mascota).eliminar(a => a === accion.atencion);
    }
    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;