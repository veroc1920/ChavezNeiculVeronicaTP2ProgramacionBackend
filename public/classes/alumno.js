import { Persona } from "./persona.js";
export class Alumno extends Persona {
    carrera;
    constructor(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email, carrera) {
        super(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email);
        this.carrera = carrera;
    }
    presentarse() {
        return `Soy la alumna ${this.nombre} ${this.apellido} y estudio la carrera: ${this.carrera}`;
    }
}
//# sourceMappingURL=alumno.js.map