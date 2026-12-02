import path from 'node:path';
import swaggerJsdoc from 'swagger-jsdoc';

// La documentacion se arma con dos piezas:
// 1. Esta configuracion central: datos de la API, esquemas reutilizables y seguridad.
// 2. Los comentarios @swagger que viven encima de cada ruta (src/routes/*.ts).
export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AcademiaAPI',
      version: '1.0.0',
      description:
        'API de gestion de cursos e instructores. Para las rutas con candado: ' +
        'haga login, copie el token y peguelo en el boton Authorize.',
    },
    // URL relativa: funciona igual en localhost y cuando la API este desplegada.
    servers: [{ url: '/', description: 'Este servidor' }],
    tags: [
      { name: 'Auth', description: 'Registro, login y perfil' },
      { name: 'Courses', description: 'Cursos' },
      { name: 'Instructors', description: 'Instructores (solo ADMIN escribe)' },
    ],
    components: {
      // El candado: sin esto no aparece el boton Authorize.
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      // Esquemas reutilizables: se definen una vez y se citan con $ref.
      schemas: {
        Course: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Backend con Node.js' },
            capacity: { type: 'integer', example: 30 },
            instructorId: { type: 'integer', nullable: true, example: 1 },
          },
        },
        CourseInput: {
          type: 'object',
          required: ['title', 'capacity'],
          properties: {
            title: { type: 'string', minLength: 3, example: 'Backend con Node.js' },
            capacity: { type: 'integer', minimum: 1, example: 30 },
            instructorId: { type: 'integer', description: 'Solo lo usa el ADMIN', example: 1 },
          },
        },
        Instructor: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Laura Gomez' },
            email: { type: 'string', format: 'email', example: 'laura@universidad.edu' },
            userId: { type: 'integer', nullable: true, example: 3 },
          },
        },
        InstructorInput: {
          type: 'object',
          required: ['name', 'email'],
          properties: {
            name: { type: 'string', minLength: 2, example: 'Laura Gomez' },
            email: { type: 'string', format: 'email', example: 'laura@universidad.edu' },
          },
        },
        // Nunca se documenta (ni se devuelve) el campo password.
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 7 },
            name: { type: 'string', example: 'Ana Torres' },
            email: { type: 'string', format: 'email', example: 'ana@academia.edu' },
            role: { type: 'string', enum: ['ADMIN', 'INSTRUCTOR', 'STUDENT'], example: 'STUDENT' },
          },
        },
        // El formato unico de error que construimos con el middleware de errores.
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'COURSE_NOT_FOUND' },
                message: { type: 'string', example: 'Curso no encontrado' },
                details: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      campo: { type: 'string', example: 'capacity' },
                      mensaje: { type: 'string', example: 'capacity debe ser mayor que 0' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      // Parametro y respuestas que se repiten en muchas rutas.
      parameters: {
        IdParam: {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer', minimum: 1, example: 1 },
        },
      },
      responses: {
        ValidationError: {
          description: 'Datos de entrada invalidos (VALIDATION_ERROR)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
        Unauthorized: {
          description: 'Sin token o token invalido (TOKEN_MISSING, TOKEN_INVALID)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
        Forbidden: {
          description: 'El rol o el usuario no tiene permiso (FORBIDDEN_ROLE, NOT_COURSE_OWNER)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
        NotFound: {
          description: 'El recurso no existe',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
        Conflict: {
          description: 'Ya existe un registro con ese valor unico (DUPLICATE, EMAIL_TAKEN)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
        TooManyRequests: {
          description: 'Demasiados intentos fallidos (TOO_MANY_REQUESTS)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
        },
      },
    },
  },
  // Donde buscar los comentarios @swagger: la carpeta routes que esta al lado de docs.
  // Con npm run dev es src/routes (.ts); con npm start o en Docker es dist/routes (.js).
  apis: [path.join(__dirname, '../routes/*.{ts,js}').split(path.sep).join('/')],
});
