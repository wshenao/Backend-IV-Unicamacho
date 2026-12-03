// Una clase que hereda de Error y le agrega datos
class AppError extends Error {
  constructor(statusCode, message, code) {
    super(message); // llama al constructor de Error
    this.statusCode = statusCode;
    this.code = code;
  }
}

function findCourse(id) {
  if (id !== 1) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');
  return { id, title: 'Backend' };
}

// throw corta la funcion y salta hasta el catch mas cercano
try {
  console.log(findCourse(1).title);
  console.log(findCourse(99).title); // aqui salta
  console.log('esta linea no se ejecuta');
} catch (error) {
  console.log(error instanceof AppError, error.statusCode, error.code);
} finally {
  console.log('finally se ejecuta siempre');
}

// Con promesas: hay que usar await para que el catch la atrape
async function findLater() { return findCourse(99); }
(async () => {
  try {
    await findLater();
  } catch (error) {
    console.log('atrapado:', error.message);
  }
})();
