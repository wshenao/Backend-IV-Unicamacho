// Tres formas de escribir lo mismo
function add(a, b) { return a + b; }
const add2 = (a, b) => { return a + b; };
const add3 = (a, b) => a + b; // sin llaves: devuelve solo
console.log(add(1, 2), add2(1, 2), add3(1, 2));

// Valor por defecto
const greet = (name = 'estudiante') => `Hola, ${name}`;
console.log(greet(), greet('Ana'));

// Callback: una funcion que se le pasa a otra para que la llame despues
function repeat(times, callback) {
  for (let i = 1; i <= times; i++) callback(i);
}
repeat(3, (i) => console.log('vuelta', i));

// Una funcion que DEVUELVE otra funcion (y recuerda sus datos: closure).
// Asi estan hechos requireRole('ADMIN') y validate(schema).
function requireRole(...roles) {
  return (user) => roles.includes(user.role); // recuerda "roles"
}
const onlyStaff = requireRole('ADMIN', 'INSTRUCTOR');
console.log(onlyStaff({ role: 'ADMIN' }), onlyStaff({ role: 'STUDENT' })); // true false
