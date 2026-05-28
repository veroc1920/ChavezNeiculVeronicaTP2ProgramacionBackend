export class Persona {
    nombre;
    apellido;
    fechaNacimiento;
    dni;
    estadoCivil;
    direccion;
    telefono;
    email;
    constructor(nombre, apellido, fechaNacimiento, dni, estadoCivil, direccion, telefono, email) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.estadoCivil = estadoCivil;
        this.direccion = direccion;
        this.telefono = telefono;
        this.email = email;
    }
    presentarse() {
        return `Nombre y apellido: ${this.nombre} ${this.apellido} - Fecha de nacimiento: ${this.fechaNacimiento}`;
    }
}
//# sourceMappingURL=persona.js.map