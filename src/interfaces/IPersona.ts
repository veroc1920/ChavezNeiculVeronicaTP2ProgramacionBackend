export interface IPersona<T> {
    nombre: string;
    apellido: string;
    fechaNacimiento: T;
    dni: number;
    estadoCivil: string;
    direccion: string;
    telefono: number;
    email: string;
    presentarse(): void;   
}