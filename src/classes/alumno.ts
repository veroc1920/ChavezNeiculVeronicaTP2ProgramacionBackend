import { Persona } from "./persona.js";

export class Alumno extends Persona {
    constructor(
        nombre: string,
        apellido: string,
        fechaNacimiento: Date,
        dni: number,
        estadoCivil: string,
        direccion: string,
        telefono: number,
        email: string,
        public carrera: string,
    ) {
        super(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email);
    }
    presentarse() {
        return `Soy la alumna ${this.nombre} ${this.apellido} y estudio la carrera: ${this.carrera}`
    }
}