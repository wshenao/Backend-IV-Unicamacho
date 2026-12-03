// Un archivo muestra lo suyo con export y otro lo usa con import.
import { randomBytes } from 'node:crypto';       // de Node
import * as maths from './06-operaciones.mjs';   // todo el archivo, con un nombre
import { double } from './06-operaciones.mjs';   // solo una funcion

console.log(maths.PI_SHORT, maths.double(4), double(5));
console.log(randomBytes(4).toString('hex')); // asi se genera el JWT_SECRET
// En academia-api:  import * as courseService from '../services/course.service'
