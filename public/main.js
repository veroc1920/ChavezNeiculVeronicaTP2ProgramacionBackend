import { Alumno } from "./classes/alumno.js";
import { Persona } from "./classes/persona.js";
import { Profesor } from "./classes/profesor.js";
const persona1 = new Persona("Marcos", "Pérez", "11-11-1990", 35987111, "Soltero", "San Martín 4765, Villa Regina", 2984687925, "marcos.per@gmail.com");
const profesor1 = new Profesor("Macarena", "Seane", "19-08-1985", 33187541, "Soltera", "Saavedra 897, Cipolletti", 2995811234, "maca.seane@gmail.com", "Psicopatología");
const alumno1 = new Alumno("Mia", "López", "05-10-2005", 40123456, "Soltera", "Rivadavia 1234, General Roca", 2984512345, "mia.lopez@gmail.com", "Psicopedagogía");
console.log(persona1.presentarse());
console.log(profesor1.presentarse());
console.log(alumno1.presentarse());
//# sourceMappingURL=main.js.map