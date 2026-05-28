import { Persona } from "./persona.js";
export declare class Profesor extends Persona {
    materia: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, dni: number, estadoCivil: string, direccion: string, telefono: number, email: string, materia: string);
    presentarse(): string;
}
//# sourceMappingURL=profesor.d.ts.map