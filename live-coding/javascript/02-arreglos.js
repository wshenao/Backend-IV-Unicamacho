const courses = [
  { id: 1, title: 'Backend', capacity: 30, enrolled: 30 },
  { id: 2, title: 'Frontend', capacity: 25, enrolled: 10 },
  { id: 3, title: 'Redes', capacity: 20, enrolled: 5 },
];

// map: transforma cada elemento. Sale un arreglo del mismo tamano
console.log(courses.map((c) => c.title));

// filter: deja solo los que cumplen
console.log(courses.filter((c) => c.enrolled < c.capacity).map((c) => c.title));

// find: el primero que cumple, o undefined
console.log(courses.find((c) => c.id === 2)?.title);

// some / every / includes: responden true o false
console.log(courses.some((c) => c.enrolled >= c.capacity)); // hay alguno lleno?
console.log(['ADMIN', 'INSTRUCTOR'].includes('STUDENT')); // asi decide requireRole

// reduce: junta todo en un solo valor
console.log(courses.reduce((sum, c) => sum + c.enrolled, 0)); // 45

// sort cambia el arreglo original: por eso se copia primero con [...]
console.log([...courses].sort((a, b) => b.capacity - a.capacity).map((c) => c.title));
