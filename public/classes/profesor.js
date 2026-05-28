import { Persona } from "./persona.js";
export class Profesor extends Persona {
    materia;
    constructor(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email, materia) {
        super(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email);
        this.materia = materia;
    }
    presentarse() {
        return `Soy la profesora ${this.nombre} ${this.apellido} y dicto la materia: ${this.materia}`;
    }
}
//# sourceMappingURL=profesor.js.map