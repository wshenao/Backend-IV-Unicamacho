// const: no se puede reasignar. let: si. (var ya no se usa)
const course = { id: 1, title: 'Backend', capacity: 30, instructorId: null };
let taken = 0;
taken = taken + 1;

// Desestructurar: sacar propiedades a variables
const { title, capacity } = course;
console.log(title, capacity); // Backend 30

// ...resto: todo lo demas
const { id, ...withoutId } = course;
console.log(withoutId); // { title, capacity, instructorId }

// Copiar un objeto y cambiar algo (el original no cambia)
const bigger = { ...course, capacity: 50 };
console.log(course.capacity, bigger.capacity); // 30 50

// ?. si lo de la izquierda es null, devuelve undefined en vez de explotar
console.log(course.instructor?.name); // undefined

// ?? usa el valor de la derecha solo si hay null o undefined
console.log(course.instructorId ?? 'sin instructor');
console.log(0 ?? 10, 0 || 10); // 0 10  -> || tambien reemplaza el 0

// === compara valor y tipo
console.log('30' === 30, Number('30') === 30); // false true
