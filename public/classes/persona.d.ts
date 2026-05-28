import type { IPersona } from "../interfaces/IPersona.js";
export declare class Persona implements IPersona {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    dni: number;
    estadoCivil: string;
    direccion: string;
    telefono: number;
    email: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, dni: number, estadoCivil: string, direccion: string, telefono: number, email: string);
    presentarse(): string;
}
//# sourceMappingURL=persona.d.ts.map