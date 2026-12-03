# Códigos de error de la API

Todos los errores salen con el mismo formato: `{ "error": { "code", "message", "details" } }`.

| HTTP | `code` | Cuándo |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Un campo no cumple; `details` dice cuál |
| 400 | `INVALID_JSON` | El cuerpo no es JSON |
| 401 | `TOKEN_MISSING`, `TOKEN_INVALID` | Sin token, o vencido |
| 401 | `INVALID_CREDENTIALS` | Correo o contraseña mal |
| 403 | `FORBIDDEN_ROLE` | El rol no puede hacerlo |
| 403 | `NOT_COURSE_OWNER`, `NOT_ENROLLMENT_OWNER` | El recurso es de otra persona |
| 404 | `COURSE_NOT_FOUND`, `INSTRUCTOR_NOT_FOUND`, `ENROLLMENT_NOT_FOUND`, `STUDENT_NOT_FOUND`, `USER_NOT_FOUND`, `ROUTE_NOT_FOUND` | No existe |
| 409 | `EMAIL_TAKEN`, `DUPLICATE` | Ya existe |
| 409 | `ALREADY_ENROLLED`, `COURSE_FULL`, `ALREADY_CANCELLED` | Lo impide una regla del negocio |
| 409 | `RELATION_CONFLICT` | Otros datos dependen de ese registro |
| 429 | `TOO_MANY_REQUESTS` | Más de 10 intentos fallidos de login en 15 minutos |
| 503 | `DATABASE_UNAVAILABLE` | La base de datos no responde |
| 500 | `INTERNAL_ERROR` | Error inesperado |
