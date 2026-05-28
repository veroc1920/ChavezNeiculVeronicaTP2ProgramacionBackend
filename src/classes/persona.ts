import type { IPersona } from "../interfaces/IPersona.js";

export class Persona implements IPersona<Date> {
    constructor(
        public nombre: string,
        public apellido: string,
        public fechaNacimiento: Date,
        public dni: number,
        public estadoCivil: string,
        public direccion: string,
        public telefono: number,
        public email: string,
    ) {}

    presentarse() {
        return `Nombre y apellido: ${this.nombre} ${this.apellido} - Fecha de nacimiento: ${this.fechaNacimiento}`
    }
}
