import { Persona } from "./persona.js";

export class Profesor extends Persona {
    constructor(
        nombre: string,
        apellido: string,
        fechaNacimiento: Date,
        dni: number,
        estadoCivil: string,
        direccion: string,
        telefono: number,
        email: string,
        public materia: string,
    ) {
        super(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email);
    }
    presentarse() {
        return `Soy la profesora ${this.nombre} ${this.apellido} y dicto la materia: ${this.materia}`
    }
}