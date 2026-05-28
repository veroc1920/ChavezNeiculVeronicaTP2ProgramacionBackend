import { Persona } from "./persona.js";
export declare class Alumno extends Persona {
    carrera: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, dni: number, estadoCivil: string, direccion: string, telefono: number, email: string, carrera: string);
    presentarse(): string;
}
//# sourceMappingURL=alumno.d.ts.map