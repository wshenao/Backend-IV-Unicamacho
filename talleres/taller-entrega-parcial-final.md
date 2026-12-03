# Taller práctico · Entrega del parcial final

**Programación V · Backend · UNIAJC · 2 de diciembre de 2026**
Por equipo de proyecto. Se trabaja toda la clase. **Entrega: antes de la clase del 9 de diciembre**, día de la sustentación.

## Objetivo

Dejar el repositorio **funcionando en cualquier computador**, con todo lo que se solicita en el parcial final, en la rama **`main`**.

La prueba es simple: alguien clona su repositorio en una carpeta nueva, sigue el README y la API funciona. Si solo funciona en su computador, todavía no está lista.

## Plan de la clase

| Bloque | Qué se hace | Listo cuando |
|---|---|---|
| 1 | Marcar en la lista lo que falta y repartir tareas | Cada integrante tiene una tarea |
| 2 | Seguridad | La API arranca y bloquea el intento 11 de login |
| 3 | Regla del negocio y búsqueda | La regla responde 409 cuando debe |
| 4 | Pruebas | `npm test` en verde |
| 5 | Docker, GitHub Actions y Render | La URL pública responde |
| 6 | Frontend conectado | Login, lista y una acción desde la página |
| 7 | README, guion y clon en carpeta nueva | Funciona desde cero |

Trabajen en ramas y unan a `main` con pull request. **Cada integrante debe tener commits propios.**

```bash
git switch main
git pull
git switch -c feature/seguridad
```

---

## Parte 1 · Cómo debe quedar el repositorio

```text
su-repositorio/
├── README.md
├── .gitignore                 node_modules, dist, coverage y .env
├── .github/workflows/ci.yml   pruebas automáticas
├── su-api/
│   ├── .env.example           todas las variables, sin valores reales
│   ├── package.json           scripts: dev, build, start, seed y test
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── docker-compose.yml     dos servicios: la base y la API
│   ├── jest.config.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   ├── src/
│   │   ├── app.ts             arma la API
│   │   ├── index.ts           la enciende
│   │   ├── docs/swagger.ts
│   │   ├── routes/
│   │   ├── middlewares/       auth, validate, rate-limit y error
│   │   ├── schemas/           Zod
│   │   ├── controllers/
│   │   ├── services/          reglas del negocio
│   │   ├── repositories/      consultas a la base
│   │   ├── errors/            AppError
│   │   └── lib/               cliente de Prisma
│   └── tests/
│       ├── unit/
│       └── integration/
├── frontend/                  página que usa la API
└── docs/
    ├── codigos-de-error.md
    ├── guion-sustentacion.md
    └── capturas/
```

Si su proyecto ya tiene otro orden, no hace falta mover todo. Lo que no puede faltar es cada pieza. Si su frontend está en otro repositorio, pongan el enlace en el README.

## Parte 2 · Lo que se solicita

Marquen lo que ya tienen. Lo que quede sin marcar es su trabajo de hoy.

### Arquitectura y código

- [ ] Las capas están separadas: rutas → controladores → servicios → repositorios.
- [ ] Las reglas del negocio están en los servicios, no en los controladores.
- [ ] TypeScript en modo estricto y `npm run build` sin errores.
- [ ] Nombres claros, sin código repetido ni archivos que no se usan.

### API REST

- [ ] CRUD completo de al menos un recurso principal.
- [ ] URL con sustantivos en plural y el método correcto: GET, POST, PUT o PATCH, DELETE.
- [ ] Códigos correctos: 200, 201, 204, 400, 401, 403, 404, 409 y 429.
- [ ] Una lista con **búsqueda o filtro** y **paginación**.

### Base de datos

- [ ] PostgreSQL con Prisma, mínimo tres tablas relacionadas.
- [ ] Todas las migraciones están en el repositorio.
- [ ] Un seed que se puede ejecutar varias veces sin dañar ni repetir datos.
- [ ] Al menos un índice y los campos únicos que correspondan.
- [ ] Sin consultas dentro de ciclos (problema N+1).

### Regla del negocio

- [ ] Al menos una regla propia que vaya más allá del CRUD. Por ejemplo: cupos, existencias, horarios que se cruzan, estados.
- [ ] Si la regla cambia varios datos, o dos personas pueden chocar, usa una **transacción**.

### Seguridad

- [ ] Registro y login con JWT, y contraseñas con hash.
- [ ] El rol no se puede elegir al registrarse.
- [ ] Permisos por **rol** y por **dueño**: nadie cambia lo de otra persona.
- [ ] `helmet`, CORS con direcciones concretas y límite de intentos en el login.
- [ ] Ninguna respuesta trae la contraseña ni su hash.
- [ ] Ningún secreto en el código ni en el historial. El `.env` no está en el repositorio.
- [ ] La API avisa y no arranca si falta una variable obligatoria.

### Validaciones y errores

- [ ] Zod revisa el cuerpo, los parámetros y la búsqueda.
- [ ] Todos los errores tienen el mismo formato: `{ "error": { "code", "message", "details" } }`.
- [ ] Un id que no es número, un JSON roto y una ruta que no existe también responden con ese formato.
- [ ] Los errores 500 no muestran detalles internos en producción.

### Pruebas

- [ ] `npm test` en verde, en una base distinta a la de desarrollo.
- [ ] **Unitarias** de la regla del negocio, con repositorios de mentira (mocks).
- [ ] **De integración** con Supertest: registro, login, un caso correcto, 400, 401, 403, 404 y 409.
- [ ] Una prueba de **autorización cruzada**: un usuario intenta cambiar lo de otro y recibe 403.

### Documentación

- [ ] Swagger en `/api-docs` con todas las rutas, sus respuestas y el candado en las protegidas.
- [ ] README completo (Parte 4).
- [ ] `docs/codigos-de-error.md` con todos los códigos.

### Docker, CI y despliegue

- [ ] `Dockerfile` de dos etapas y `docker-compose.yml` con la base y la API.
- [ ] GitHub Actions instala, compila y prueba en cada pull request.
- [ ] La API está en internet y su URL está en el README.
- [ ] En la URL pública funcionan `/health` y `/api-docs`.

### Frontend conectado

- [ ] Una página que usa la API: login, una lectura y una acción que guarda datos.
- [ ] Si algo falla, la persona ve un mensaje que se entiende.
- [ ] Funciona desde otra dirección, con CORS bien configurado.

### GitHub

- [ ] Todo está unido en **`main`**. Lo que esté en otra rama no cuenta como entregado.
- [ ] Todos los integrantes tienen commits propios.
- [ ] Pull requests revisados por otro integrante.
- [ ] Etiqueta **`parcial-final`** en el último commit de `main`.

---

## Parte 3 · Código de ayuda

El ejemplo es `academia-api` (cursos y matrículas). **Cambien los nombres por los de su proyecto.** Cada bloque dice dónde va. Los archivos nuevos se dan completos.

### 3.1 Instalar lo que falta

En la carpeta de la API:

```bash
npm i helmet cors express-rate-limit prisma
npm i -D jest@30 ts-jest@29 supertest @types/jest@30 @types/supertest @types/cors
npm pkg set scripts.seed="prisma db seed" scripts.test="jest --runInBand" prisma.seed="tsx prisma/seed.ts"
```

Si su seed no tiene esta línea, pónganla de **primera** en `prisma/seed.ts`:

```typescript
import 'dotenv/config';
```

### 3.2 Seguridad

**Archivo nuevo `src/lib/origins.ts`:**

```typescript
// CORS_ORIGIN trae una o varias paginas separadas por coma:
// CORS_ORIGIN="http://localhost:5500,https://mi-frontend.com"
export function allowedOrigins(): string[] {
  return (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin !== '');
}
```

| Código | Qué hace |
|---|---|
| `?? ''` | Si la variable no existe, usa un texto vacío |
| `.split(',')` | Corta el texto por comas y lo vuelve una lista |
| `.map(...trim())` | Quita los espacios de cada dirección |
| `.filter(...)` | Bota las que quedaron vacías |

**Archivo nuevo `src/middlewares/rate-limit.middleware.ts`:**

```typescript
import rateLimit from 'express-rate-limit';
import { AppError } from '../errors/app-error';

// Freno al que intenta adivinar contrasenas: 10 intentos FALLIDOS por IP cada 15 minutos.
// Los inicios de sesion correctos no cuentan.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new AppError(429, 'Demasiados intentos. Espere 15 minutos', 'TOO_MANY_REQUESTS'));
  },
});
```

| Código | Qué hace |
|---|---|
| `windowMs` y `limit` | Máximo 10 intentos por IP cada 15 minutos |
| `skipSuccessfulRequests` | Los inicios de sesión correctos no cuentan |
| `handler` | Al pasarse, manda un `AppError` 429. Sale con el mismo formato de todos los errores |

**En `src/routes/auth.routes.ts`:** importen `loginLimiter` junto a los demás `import` y pónganlo en la ruta de login, **antes** de `validate`:

```typescript
import { loginLimiter } from '../middlewares/rate-limit.middleware';

router.post('/login', loginLimiter, validate(loginSchema), login);
```

**Archivo nuevo `src/app.ts`:** pasen aquí todo lo que arma la API y que hoy está en `index.ts`. Cambien las rutas por las suyas.

```typescript
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import courseRoutes from './routes/course.routes';
import enrollmentRoutes from './routes/enrollment.routes';
import instructorRoutes from './routes/instructor.routes';
import authRoutes from './routes/auth.routes';
import { errorMiddleware, notFoundMiddleware } from './middlewares/error.middleware';
import { swaggerSpec } from './docs/swagger';
import { allowedOrigins } from './lib/origins';

// app.ts ARMA la aplicacion, pero no la enciende.
// Asi las pruebas pueden usar la app sin abrir un puerto. La enciende index.ts.
export const app = express();

// En Render la API esta detras de un proxy: sin esto, todos los visitantes parecen la misma IP.
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

app.use(helmet()); // cabeceras de seguridad
app.use(cors({ origin: allowedOrigins(), exposedHeaders: ['X-Total-Count'] })); // que paginas pueden usar la API
app.use(express.json({ limit: '100kb' }));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);
app.use('/enrollments', enrollmentRoutes);
app.use('/instructors', instructorRoutes);

// Documentacion interactiva en /api-docs y el contrato en JSON para Postman o el frontend.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (req, res) => {
  res.json(swaggerSpec);
});

// Siempre AL FINAL: Express ejecuta los middlewares en el orden en que se declaran.
app.use(notFoundMiddleware); // ninguna ruta respondio -> 404 en JSON
app.use(errorMiddleware);    // cualquier error de cualquier ruta termina aqui
```

| Código | Qué hace |
|---|---|
| `export const app` | Crea la aplicación y la comparte. Las pruebas la usan sin encender el servidor |
| `helmet()` | Agrega cabeceras que protegen contra ataques comunes del navegador |
| `cors({ origin })` | Dice qué páginas web pueden usar la API. Las demás quedan bloqueadas por el navegador |
| `exposedHeaders` | Deja que el frontend lea la cabecera `X-Total-Count` |
| `express.json({ limit: '100kb' })` | Lee el JSON y rechaza los que son demasiado grandes |
| `trust proxy` | En Render hay un intermediario. Esto deja ver la IP real de cada persona |
| los dos middlewares del final | Van **de últimos**: reciben las rutas que no existen y todos los errores |

**`src/index.ts`, archivo completo:** ahora solo enciende.

```typescript
import 'dotenv/config'; // siempre primero: carga el .env antes que todo lo demas
import { app } from './app';

// Si falta una variable, la API no arranca y dice cual falta.
for (const name of ['DATABASE_URL', 'JWT_SECRET']) {
  if (!process.env[name]) {
    console.error(`Falta la variable de entorno ${name}. Revise el archivo .env (o el panel de Render).`);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
```

| Código | Qué hace |
|---|---|
| `import 'dotenv/config'` | Va en la primera línea: carga el `.env` antes que todo |
| `for (const name of [...])` | Revisa las variables obligatorias |
| `process.exit(1)` | Si falta una, la API no arranca y dice cuál falta |
| `app.listen(PORT)` | Enciende el servidor |

**En `.env` y en `.env.example`:** agreguen la variable nueva.

```bash
CORS_ORIGIN="http://localhost:5500,http://127.0.0.1:5500"
```

**Comprueben:** fallen el login 11 veces. La última debe responder 429.

### 3.3 La regla del negocio, con transacción

Así evita `academia-api` vender más cupos de los que hay. Sirve igual para existencias, citas o puestos.

**Archivo nuevo `src/repositories/enrollment.repository.ts`:**

```typescript
import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';

// Db es el cliente con el que se consulta dentro de una transaccion.
export type Db = Prisma.TransactionClient;

// Transaccion: todo lo que pase adentro se guarda completo, o no se guarda nada.
export function inTransaction<T>(work: (db: Db) => Promise<T>): Promise<T> {
  return prisma.$transaction(work);
}

interface LockedCourse {
  id: number;
  capacity: number;
}

// FOR UPDATE aparta la fila del curso: si dos estudiantes piden el ultimo cupo
// al mismo tiempo, el segundo espera a que termine el primero.
export async function lockCourse(db: Db, courseId: number): Promise<LockedCourse | null> {
  const rows = await db.$queryRaw<LockedCourse[]>`
    SELECT id, capacity FROM "Course" WHERE id = ${courseId} FOR UPDATE`;
  return rows[0] ?? null;
}

export function findOne(db: Db, studentId: number, courseId: number) {
  return db.enrollment.findUnique({ where: { studentId_courseId: { studentId, courseId } } });
}

export function countConfirmed(db: Db, courseId: number) {
  return db.enrollment.count({ where: { courseId, status: 'CONFIRMED' } });
}

// Crea la matricula o, si estaba cancelada, la vuelve a activar.
export function confirm(db: Db, studentId: number, courseId: number) {
  return db.enrollment.upsert({
    where: { studentId_courseId: { studentId, courseId } },
    update: { status: 'CONFIRMED', enrolledAt: new Date() },
    create: { studentId, courseId },
  });
}

export function findById(id: number) {
  return prisma.enrollment.findUnique({ where: { id } });
}

// Borrado logico: la matricula no se elimina, cambia de estado.
export function cancel(id: number) {
  return prisma.enrollment.update({ where: { id }, data: { status: 'CANCELLED' } });
}

export function findByStudent(studentId: number) {
  return prisma.enrollment.findMany({
    where: { studentId },
    orderBy: { enrolledAt: 'desc' },
    include: { course: { select: { id: true, title: true } } },
  });
}

export function findByCourse(courseId: number) {
  return prisma.enrollment.findMany({
    where: { courseId, status: 'CONFIRMED' },
    orderBy: { enrolledAt: 'asc' },
    include: { student: { select: { id: true, name: true, email: true } } },
  });
}
```

| Código | Qué hace |
|---|---|
| `inTransaction(work)` | Recibe una función. Todo lo que ella haga se guarda completo, o no se guarda nada |
| `FOR UPDATE` | Aparta la fila del curso. Si dos personas piden el último cupo, la segunda espera |
| `$queryRaw` con comillas invertidas | SQL directo, pero seguro: Prisma envía el valor aparte y evita la inyección SQL |
| `rows[0] ?? null` | El curso, o `null` si no existe |
| `upsert` en `confirm` | Crea la matrícula o reactiva la cancelada |
| `cancel` | No borra: cambia el estado. Así queda la historia |
| `include` con `select` | Trae los datos relacionados en la misma consulta, y solo los campos necesarios |

**Archivo nuevo `src/services/enrollment.service.ts`:**

```typescript
import * as enrollmentRepository from '../repositories/enrollment.repository';
import * as studentRepository from '../repositories/student.repository';
import { assertOwner } from './course.service';
import { AuthUser } from '../models/user.model';
import { AppError } from '../errors/app-error';

// Del usuario del token al perfil de estudiante.
async function getStudent(user: AuthUser) {
  const student = await studentRepository.findByUserId(user.id);
  if (!student) throw new AppError(404, 'La cuenta no tiene perfil de estudiante', 'STUDENT_NOT_FOUND');
  return student;
}

// Las tres reglas del negocio: el curso existe, no esta matriculado ya y hay cupo.
export async function enroll(user: AuthUser, courseId: number) {
  const student = await getStudent(user);

  return enrollmentRepository.inTransaction(async (db) => {
    const course = await enrollmentRepository.lockCourse(db, courseId);
    if (!course) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');

    const existing = await enrollmentRepository.findOne(db, student.id, courseId);
    if (existing?.status === 'CONFIRMED') {
      throw new AppError(409, 'Ya esta matriculado en este curso', 'ALREADY_ENROLLED');
    }

    const taken = await enrollmentRepository.countConfirmed(db, courseId);
    if (taken >= course.capacity) throw new AppError(409, 'El curso no tiene cupos', 'COURSE_FULL');

    return enrollmentRepository.confirm(db, student.id, courseId);
  });
}

export async function listMine(user: AuthUser) {
  const student = await getStudent(user);
  return enrollmentRepository.findByStudent(student.id);
}

// Solo el dueno de la matricula puede cancelarla.
export async function cancelMine(user: AuthUser, enrollmentId: number) {
  const student = await getStudent(user);
  const enrollment = await enrollmentRepository.findById(enrollmentId);
  if (!enrollment) throw new AppError(404, 'Matricula no encontrada', 'ENROLLMENT_NOT_FOUND');
  if (enrollment.studentId !== student.id) {
    throw new AppError(403, 'Solo puede cancelar sus propias matriculas', 'NOT_ENROLLMENT_OWNER');
  }
  if (enrollment.status === 'CANCELLED') {
    throw new AppError(409, 'La matricula ya estaba cancelada', 'ALREADY_CANCELLED');
  }
  return enrollmentRepository.cancel(enrollmentId);
}

// Los matriculados de un curso: solo su instructor o el ADMIN.
export async function listByCourse(user: AuthUser, courseId: number) {
  await assertOwner(courseId, user);
  return enrollmentRepository.findByCourse(courseId);
}
```

| Código | Qué hace |
|---|---|
| `getStudent(user)` | Pasa del usuario del token a su perfil de estudiante |
| primera regla | El curso debe existir (404) |
| segunda regla | No puede matricularse dos veces (409 `ALREADY_ENROLLED`) |
| tercera regla | Debe haber cupo (409 `COURSE_FULL`) |
| `throw` dentro de la transacción | Cancela todo lo que se había hecho en ella |
| `enrollment.studentId !== student.id` | Nadie cancela la matrícula de otra persona (403) |

En este ejemplo, `assertOwner` es la función de `course.service.ts` que revisa quién es el dueño del curso. Para usarla desde otro archivo debe decir `export async function assertOwner`.

### 3.4 Búsqueda y paginación

**En el esquema Zod de su recurso** (`src/schemas/course.schema.ts`), después de los otros esquemas:

```typescript
export const listCoursesSchema = z.object({
  search: z.string().trim().max(100, 'search es muy largo').optional(),
  page: z.coerce.number({ error: 'page debe ser un numero' }).int().min(1, 'page empieza en 1').max(10000).default(1),
  limit: z.coerce.number({ error: 'limit debe ser un numero' }).int().min(1).max(50, 'limit maximo es 50').default(20),
});

export type ListCoursesQuery = z.infer<typeof listCoursesSchema>;
```

**`src/middlewares/validate.middleware.ts`, archivo completo:**

```typescript
import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';
import { AppError } from '../errors/app-error';

// Valida body, params o query con un esquema Zod ANTES de llegar al controlador.
// Si el body es valido, lo reemplaza por la version limpia: convertida y sin campos extra.
export function validate(schema: ZodType, source: 'body' | 'params' | 'query' = 'body') {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((i) => ({ campo: i.path.join('.'), mensaje: i.message }));
      return next(new AppError(400, 'Datos de entrada invalidos', 'VALIDATION_ERROR', details));
    }
    if (source === 'body') req.body = result.data;
    // En Express 5 req.query es de solo lectura: la version limpia va en res.locals.
    if (source === 'query') res.locals.query = result.data;
    next();
  };
}
```

| Código | Qué hace |
|---|---|
| `'query'` | Ahora también revisa lo que viene después del `?` |
| `res.locals.query` | En Express 5 no se puede escribir en `req.query`; los datos limpios se guardan aquí |

**En el repositorio de su recurso**, en lugar de la función que traía toda la lista:

```typescript
export async function findPage({ search, page, limit }: { search?: string; page: number; limit: number }) {
  const where: Prisma.CourseWhereInput = search
    ? { title: { contains: search, mode: 'insensitive' } }
    : {};
  const [courses, total] = await Promise.all([
    prisma.course.findMany({ where, orderBy: { id: 'asc' }, skip: (page - 1) * limit, take: limit }),
    prisma.course.count({ where }),
  ]);
  return { courses, total };
}
```

**En el servicio:** reemplacen la función que lista. El `import` va arriba, con los demás.

```typescript
import { ListCoursesQuery } from '../schemas/course.schema';

export async function listCourses(query: ListCoursesQuery) {
  return courseRepository.findPage(query);
}
```

**En el controlador:** reemplacen la función que lista.

```typescript
export async function getAllCourses(req: Request, res: Response) {
  const { courses, total } = await courseService.listCourses(res.locals.query);
  res.set('X-Total-Count', String(total)).status(200).json(courses);
}
```

**En la ruta:** agreguen `validate` antes del controlador e importen `listCoursesSchema`.

```typescript
router.get('/', validate(listCoursesSchema, 'query'), getAllCourses);
```

| Código | Qué hace |
|---|---|
| `.default(1)` y `.default(20)` | Si no mandan página o tamaño, usa esos |
| `skip` y `take` | Salta las páginas anteriores y trae solo una |
| `mode: 'insensitive'` | Busca sin importar mayúsculas |
| `Promise.all` | Pide la lista y el total al mismo tiempo |
| `X-Total-Count` | Una cabecera con el total. La lista queda igual que antes |

**Comprueben:** `/courses?search=back&page=1&limit=5` responde la lista y `/courses?page=0` responde 400.

### 3.5 Pruebas

**Archivo nuevo `jest.config.js`** (junto a `package.json`):

```javascript
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  transform: { '^.+\\.ts$': ['ts-jest', { tsconfig: 'tests/tsconfig.json' }] },
  setupFiles: ['<rootDir>/tests/setup-env.js'], // antes de cada archivo: variables de prueba
  globalSetup: '<rootDir>/tests/global-setup.js', // una sola vez: crea las tablas de prueba
  collectCoverageFrom: ['src/**/*.ts', '!src/index.ts'],
};
```

| Código | Qué hace |
|---|---|
| `transform` | `ts-jest` traduce TypeScript para poder probarlo |
| `setupFiles` | Antes de cada archivo: pone las variables de prueba |
| `globalSetup` | Una sola vez: crea las tablas de prueba |

**Archivo nuevo `tests/tsconfig.json`:**

```json
{
  "extends": "../tsconfig.json",
  "compilerOptions": { "rootDir": "..", "noEmit": true, "isolatedModules": true, "types": ["jest", "node"] },
  "include": ["./**/*.ts", "../src/**/*.ts"]
}
```

| Código | Qué hace |
|---|---|
| `types: [jest, node]` | Para que VS Code conozca `it`, `expect` y `describe` |

**Archivo nuevo `tests/setup-env.js`:** cambien el usuario, la clave y el nombre por los de su base. El nombre debe terminar en `_test`.

```javascript
// Las pruebas borran datos: por eso usan SU PROPIA base, que debe terminar en _test.
require('dotenv').config({ quiet: true });

const url =
  process.env.DATABASE_URL_TEST || 'postgresql://academia:academia123@localhost:5432/academia_db_test';

if (!new URL(url).pathname.endsWith('_test')) {
  throw new Error('DATABASE_URL_TEST debe apuntar a una base que termine en _test');
}

process.env.DATABASE_URL = url;
process.env.JWT_SECRET = 'secreto-solo-para-pruebas';
process.env.CORS_ORIGIN = 'http://localhost:5500';
process.env.NODE_ENV = 'test';
```

| Código | Qué hace |
|---|---|
| `endsWith('_test')` | Seguro contra accidentes: las pruebas borran datos y solo corren en una base `_test` |
| `process.env...` | Cambia las variables antes de que se cargue la API |

**Archivo nuevo `tests/global-setup.js`:**

```javascript
const { execSync } = require('node:child_process');

// Crea la base de prueba si no existe y le aplica las migraciones.
module.exports = () => {
  require('./setup-env');
  execSync('npx prisma migrate deploy', { stdio: 'pipe', env: process.env });
};
```

| Código | Qué hace |
|---|---|
| `execSync('npx prisma migrate deploy')` | Crea la base de prueba si no existe y le pone las tablas |

**Archivo nuevo `tests/helpers.ts`:** cambien las tablas por las suyas. Primero se borra lo que depende de otros.

```typescript
import bcrypt from 'bcryptjs';
import request from 'supertest';
import { app } from '../src/app';
import { prisma } from '../src/lib/prisma';

export const PASSWORD = 'Clave123*';

// Deja la base de prueba vacia. El orden importa: primero lo que depende de otros.
export async function cleanDatabase() {
  await prisma.enrollment.deleteMany();
  await prisma.course.deleteMany();
  await prisma.student.deleteMany();
  await prisma.instructor.deleteMany();
  await prisma.user.deleteMany();
}

export async function loginAs(email: string): Promise<string> {
  const res = await request(app).post('/auth/login').send({ email, password: PASSWORD });
  return res.body.token;
}

// Registra un estudiante por la API (como lo haria el frontend) y devuelve su token.
export async function newStudent(email: string): Promise<string> {
  await request(app).post('/auth/register').send({ name: 'Estudiante', email, password: PASSWORD });
  return loginAs(email);
}

// Un instructor no se puede registrar por la API: se crea directo en la base.
export async function newInstructor(email: string) {
  const user = await prisma.user.create({
    data: { name: 'Instructor', email, password: await bcrypt.hash(PASSWORD, 4), role: 'INSTRUCTOR' },
  });
  const instructor = await prisma.instructor.create({ data: { name: 'Instructor', email, userId: user.id } });
  return { token: await loginAs(email), instructorId: instructor.id };
}
```

| Código | Qué hace |
|---|---|
| `cleanDatabase` | Deja la base vacía antes de cada prueba. Así ninguna depende de otra |
| `newStudent` y `newInstructor` | Crean un usuario y devuelven su token |

**Prueba unitaria, archivo nuevo `tests/unit/enrollment.service.test.ts`:**

```typescript
import * as enrollmentRepository from '../../src/repositories/enrollment.repository';
import * as studentRepository from '../../src/repositories/student.repository';
import { enroll, cancelMine } from '../../src/services/enrollment.service';
import { AuthUser } from '../../src/models/user.model';

// Prueba UNITARIA: se prueban solo las reglas del Service.
// Los repositorios son de mentira (mocks), por eso no hace falta PostgreSQL.
jest.mock('../../src/repositories/enrollment.repository');
jest.mock('../../src/repositories/student.repository');

const enrollments = jest.mocked(enrollmentRepository);
const students = jest.mocked(studentRepository);

const user: AuthUser = { id: 1, role: 'STUDENT' };
const date = new Date();

beforeEach(() => {
  jest.resetAllMocks();
  students.findByUserId.mockResolvedValue({ id: 10, name: 'Ana', email: 'ana@test.com', userId: 1 });
  enrollments.inTransaction.mockImplementation((work) => work({} as enrollmentRepository.Db));
  enrollments.lockCourse.mockResolvedValue({ id: 5, capacity: 2 });
  enrollments.findOne.mockResolvedValue(null);
  enrollments.countConfirmed.mockResolvedValue(0);
});

describe('enroll', () => {
  it('matricula cuando hay cupo', async () => {
    const created = { id: 1, studentId: 10, courseId: 5, status: 'CONFIRMED' as const, enrolledAt: date };
    enrollments.confirm.mockResolvedValue(created);

    const result = await enroll(user, 5);

    expect(result).toEqual(created);
    expect(enrollments.confirm).toHaveBeenCalledWith(expect.anything(), 10, 5);
  });

  it('rechaza con COURSE_FULL cuando no quedan cupos', async () => {
    enrollments.countConfirmed.mockResolvedValue(2);

    await expect(enroll(user, 5)).rejects.toMatchObject({ statusCode: 409, code: 'COURSE_FULL' });
    expect(enrollments.confirm).not.toHaveBeenCalled();
  });

  it('rechaza con ALREADY_ENROLLED si ya estaba matriculado', async () => {
    enrollments.findOne.mockResolvedValue({
      id: 1, studentId: 10, courseId: 5, status: 'CONFIRMED', enrolledAt: date,
    });

    await expect(enroll(user, 5)).rejects.toMatchObject({ statusCode: 409, code: 'ALREADY_ENROLLED' });
  });

  it('deja volver a matricularse si la anterior estaba cancelada', async () => {
    enrollments.findOne.mockResolvedValue({
      id: 1, studentId: 10, courseId: 5, status: 'CANCELLED', enrolledAt: date,
    });

    await enroll(user, 5);

    expect(enrollments.confirm).toHaveBeenCalledTimes(1);
  });

  it('rechaza con COURSE_NOT_FOUND si el curso no existe', async () => {
    enrollments.lockCourse.mockResolvedValue(null);

    await expect(enroll(user, 99)).rejects.toMatchObject({ statusCode: 404, code: 'COURSE_NOT_FOUND' });
  });
});

describe('cancelMine', () => {
  it('no deja cancelar la matricula de otro estudiante', async () => {
    enrollments.findById.mockResolvedValue({
      id: 1, studentId: 77, courseId: 5, status: 'CONFIRMED', enrolledAt: date,
    });

    await expect(cancelMine(user, 1)).rejects.toMatchObject({ statusCode: 403, code: 'NOT_ENROLLMENT_OWNER' });
    expect(enrollments.cancel).not.toHaveBeenCalled();
  });
});
```

| Código | Qué hace |
|---|---|
| `jest.mock(...)` | Cambia los repositorios por unos de mentira. No se necesita base de datos |
| `mockResolvedValue` | Dice qué va a responder el de mentira |
| `rejects.toMatchObject` | Espera que la función falle con ese código |
| `not.toHaveBeenCalled` | Confirma que no se guardó nada |

**Prueba de integración, archivo nuevo `tests/integration/auth.test.ts`:**

```typescript
import request from 'supertest';
import { app } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { cleanDatabase, newStudent, PASSWORD } from '../helpers';

beforeEach(cleanDatabase);
afterAll(() => prisma.$disconnect());

const ana = { name: 'Ana Torres', email: 'ana@test.com', password: PASSWORD };

describe('POST /auth/register', () => {
  it('crea un STUDENT y no devuelve la contrasena', async () => {
    const res = await request(app).post('/auth/register').send(ana);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ email: ana.email, role: 'STUDENT' });
    expect(res.body).not.toHaveProperty('password');
  });

  it('guarda la contrasena como hash', async () => {
    await request(app).post('/auth/register').send(ana);
    const saved = await prisma.user.findUniqueOrThrow({ where: { email: ana.email } });

    expect(saved.password).not.toBe(ana.password);
    expect(saved.password).toMatch(/^\$2/);
  });

  it('ignora el rol que venga en el body', async () => {
    const res = await request(app).post('/auth/register').send({ ...ana, role: 'ADMIN' });

    expect(res.body.role).toBe('STUDENT');
  });

  it('responde 409 si el email ya existe', async () => {
    await request(app).post('/auth/register').send(ana);
    const res = await request(app).post('/auth/register').send(ana);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('EMAIL_TAKEN');
  });

  it('responde 400 con el detalle de cada campo', async () => {
    const res = await request(app).post('/auth/register').send({ name: 'A', email: 'no-es-email' });

    expect(res.status).toBe(400);
    expect(res.body.error.details.map((d: { campo: string }) => d.campo)).toEqual(['name', 'email', 'password']);
  });
});

describe('POST /auth/login y GET /auth/me', () => {
  it('con credenciales correctas entrega un token que sirve', async () => {
    const token = await newStudent('luis@test.com');
    const res = await request(app).get('/auth/me').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.email).toBe('luis@test.com');
  });

  it('con la contrasena mal responde 401', async () => {
    await newStudent('luis@test.com');
    const res = await request(app).post('/auth/login').send({ email: 'luis@test.com', password: 'otra-clave' });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
  });

  it('sin token responde 401', async () => {
    const res = await request(app).get('/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('TOKEN_MISSING');
  });
});
```

| Código | Qué hace |
|---|---|
| `request(app).post(...)` | Supertest hace una petición real a la API, sin encenderla |
| preparar, actuar, comprobar | Las tres partes de una prueba, separadas con una línea en blanco |

**Autorización cruzada y choque por el último cupo, archivo nuevo `tests/integration/enrollments.test.ts`:**

```typescript
import request from 'supertest';
import { app } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { cleanDatabase, newInstructor, newStudent } from '../helpers';

beforeEach(cleanDatabase);
afterAll(() => prisma.$disconnect());

const enroll = (token: string, courseId: number) =>
  request(app).post('/enrollments').set('Authorization', `Bearer ${token}`).send({ courseId });

describe('POST /enrollments', () => {
  it('matricula y aparece en mis matriculas', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const token = await newStudent('ana@test.com');

    const res = await enroll(token, course.id);
    const mine = await request(app).get('/enrollments/mine').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(201);
    expect(mine.body).toHaveLength(1);
    expect(mine.body[0].course.title).toBe('Backend');
  });

  it('responde 409 si no hay cupos o si ya estaba matriculado', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const ana = await newStudent('ana@test.com');
    const luis = await newStudent('luis@test.com');
    await enroll(ana, course.id);

    expect((await enroll(ana, course.id)).body.error.code).toBe('ALREADY_ENROLLED');
    expect((await enroll(luis, course.id)).body.error.code).toBe('COURSE_FULL');
  });

  it('seis estudiantes al tiempo por el ultimo cupo: solo entra uno', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const emails = ['a', 'b', 'c', 'd', 'e', 'f'].map((letter) => `${letter}@test.com`);
    const tokens = await Promise.all(emails.map(newStudent));

    const answers = await Promise.all(tokens.map((token) => enroll(token, course.id)));

    expect(answers.filter((r) => r.status === 201)).toHaveLength(1);
    expect(answers.filter((r) => r.status === 409)).toHaveLength(5);
    expect(await prisma.enrollment.count()).toBe(1);
  });

  it('sin token responde 401 y con un INSTRUCTOR, 403', async () => {
    const { token } = await newInstructor('laura@test.com');

    expect((await request(app).post('/enrollments').send({ courseId: 1 })).status).toBe(401);
    expect((await enroll(token, 1)).status).toBe(403);
  });
});

describe('PATCH /enrollments/:id/cancel', () => {
  it('cancelar libera el cupo y otro estudiante no puede cancelar la mia', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const ana = await newStudent('ana@test.com');
    const luis = await newStudent('luis@test.com');
    const { body } = await enroll(ana, course.id);
    const cancel = (token: string) =>
      request(app).patch(`/enrollments/${body.id}/cancel`).set('Authorization', `Bearer ${token}`);

    expect((await cancel(luis)).body.error.code).toBe('NOT_ENROLLMENT_OWNER');
    expect((await cancel(ana)).body.status).toBe('CANCELLED');
    expect((await cancel(ana)).body.error.code).toBe('ALREADY_CANCELLED');
    expect((await enroll(luis, course.id)).status).toBe(201);
  });
});
```

| Código | Qué hace |
|---|---|
| `Promise.all(tokens.map(...))` | Seis estudiantes piden el último cupo al mismo tiempo |
| `toHaveLength(1)` | Solo uno lo logra. Si se quita `FOR UPDATE`, esta prueba falla |

**Comprueben:** `npm test`. Luego dañen una regla a propósito: alguna prueba debe fallar. Si ninguna falla, la prueba no sirve.

### 3.6 Docker

**Archivo nuevo `Dockerfile`:**

```dockerfile
# Etapa 1: instala todo y compila TypeScript
FROM node:22-alpine AS build
WORKDIR /app
RUN apk add --no-cache openssl
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci
RUN npx prisma generate
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Etapa 2: solo lo necesario para ejecutar
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN apk add --no-cache openssl
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci --omit=dev && npx prisma generate
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
# Aplica las migraciones pendientes y arranca la API
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
```

| Código | Qué hace |
|---|---|
| `AS build` | Primera etapa: instala todo y compila |
| segunda etapa | Copia solo `dist` y lo necesario. La imagen pesa menos |
| `COPY package*.json` primero | Si las dependencias no cambian, Docker no las vuelve a instalar |
| `USER node` | La API no corre como administrador |
| `CMD` | Aplica las migraciones y arranca |

**Archivo nuevo `.dockerignore`:**

```text
node_modules
dist
coverage
.env
tests
*.log
```

| Código | Qué hace |
|---|---|
| cada línea | Lo que no entra a la imagen. Sobre todo, el `.env` |

**`docker-compose.yml`, archivo completo:** cambien los nombres y las claves por los suyos.

```yaml
name: academia-parcial-final

services:
  postgres:
    image: postgres:16-alpine
    restart: always
    environment:
      POSTGRES_USER: academia
      POSTGRES_PASSWORD: academia123
      POSTGRES_DB: academia_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U academia -d academia_db"]
      interval: 5s
      retries: 10

  api:
    build: .
    restart: on-failure
    depends_on:
      postgres:
        condition: service_healthy # espera a que la base ya responda
    environment:
      # Dentro de Docker la base no es "localhost": se llama como el servicio, "postgres".
      DATABASE_URL: postgresql://academia:academia123@postgres:5432/academia_db
      JWT_SECRET: ${JWT_SECRET:?Falta JWT_SECRET en el archivo .env}
      CORS_ORIGIN: ${CORS_ORIGIN:-http://localhost:5500}
    ports:
      - "3000:3000"

volumes:
  pgdata:
```

| Código | Qué hace |
|---|---|
| dos servicios | `postgres` es la base y `api` es la API |
| `healthcheck` y `depends_on` | La API espera a que la base responda |
| `@postgres:5432` | Dentro de Docker la base se llama como el servicio, no `localhost` |
| `${JWT_SECRET:?...}` | Lo toma del `.env`. Si falta, avisa y no arranca |

**Comprueben:** `docker compose up --build -d` y abran `http://localhost:3000/health`.

**En `src/docs/swagger.ts`:** para que la documentación aparezca también compilada, importen `path` arriba y cambien la línea `apis` del final.

```typescript
import path from 'node:path';

apis: [path.join(__dirname, '../routes/*.{ts,js}').split(path.sep).join('/')],
```

### 3.7 GitHub Actions

**Archivo nuevo `.github/workflows/ci.yml`**, en la **raíz** del repositorio. Cambien `academia-api` por la carpeta de su API. El usuario, la clave y el puerto deben ser los mismos de `tests/setup-env.js`.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  pruebas:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: academia-api
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER: academia
          POSTGRES_PASSWORD: academia123
          POSTGRES_DB: academia_db
        ports: ['5432:5432']
        options: >-
          --health-cmd "pg_isready -U academia -d academia_db"
          --health-interval 5s
          --health-retries 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: academia-api/package-lock.json
      - run: npm ci
      - run: npx prisma generate
      - run: npm run build
      - run: npm test
```

| Código | Qué hace |
|---|---|
| `on: push, pull_request` | Se ejecuta solo en cada pull request y en cada cambio de `main` |
| `services: postgres` | GitHub enciende una base para las pruebas |
| `npm ci`, `build`, `test` | Si algo falla, el pull request queda en rojo |

Si GitHub no deja ejecutar Actions en su cuenta, guarden en `docs/capturas/` una captura de `npm test` y otra de `npm run build`.

### 3.8 Desplegar en Render

1. **New → PostgreSQL.** Copien la *Internal Database URL*.
2. **New → Web Service** y elijan su repositorio. *Root Directory*: la carpeta de la API. *Language*: Node.
3. *Build Command*: `npm ci --include=dev && npx prisma generate && npm run build`
4. *Start Command*: `npx prisma migrate deploy && npm start`
5. Variables: `DATABASE_URL`, `JWT_SECRET` (una clave nueva y larga), `NODE_ENV` con valor `production`, y `CORS_ORIGIN`.
6. Carguen los datos desde su computador. La dirección es la *External Database URL*:

```powershell
$env:DATABASE_URL="postgresql://..."; npm run seed
```

7. Prueben `/health` y `/api-docs` en la URL pública y pónganla en el README.

Para crear una clave:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

El plan gratis se duerme cuando nadie lo usa. Abran la URL unos minutos antes de sustentar.

### 3.9 Frontend

Carpeta nueva `frontend`, en la raíz. Se abre con Live Server (puerto 5500). Pueden usar su propio frontend: lo importante es la función `api`.

**`frontend/config.js`:**

```javascript
// Direccion de la API. En local es localhost; desplegada, la URL publica de Render.
const API_URL = location.hostname === 'localhost' || location.hostname === '127.0.0.1'
  ? 'http://localhost:3000'
  : 'https://SU-API.onrender.com';
```

| Código | Qué hace |
|---|---|
| `API_URL` | En local usa `localhost:3000`; publicado, la URL de Render |

**`frontend/index.html`:**

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Academia</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <h1>Academia</h1>
    <div id="sesion" hidden>
      <span id="usuario"></span>
      <button id="salir" type="button">Salir</button>
    </div>
  </header>

  <main>
    <p id="mensaje" role="status" hidden></p>

    <form id="form-login">
      <h2>Iniciar sesión</h2>
      <label>Correo <input name="email" type="email" autocomplete="username" required></label>
      <label>Contraseña <input name="password" type="password" autocomplete="current-password" required></label>
      <button>Entrar</button>
    </form>

    <section id="mis-matriculas" hidden>
      <h2>Mis matrículas</h2>
      <ul id="lista-matriculas"></ul>
    </section>

    <section>
      <h2>Cursos</h2>
      <form id="form-buscar">
        <label>Buscar <input name="search" type="search" placeholder="Parte del título"></label>
        <button>Buscar</button>
      </form>
      <p id="conteo"></p>
      <ul id="lista-cursos"></ul>
    </section>
  </main>

  <script src="config.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

| Código | Qué hace |
|---|---|
| `hidden` | Partes que se muestran solo cuando hacen falta |
| `role="status"` | El lector de pantalla lee el mensaje cuando cambia |
| los dos scripts al final | Primero `config.js`, porque `app.js` lo usa |

**`frontend/app.js`:**

```javascript
// ---------- 1. Elementos de la pagina y sesion ----------
const $ = (selector) => document.querySelector(selector);

let token = localStorage.getItem('token');
let user = null;
let enrolledIds = []; // cursos en los que el estudiante ya esta

// ---------- 2. Hablar con la API ----------
// Todas las peticiones pasan por aqui: agrega el token y revisa si hubo error.
async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(API_URL + path, { method, headers, body: body && JSON.stringify(body) });
  } catch {
    throw new Error('No hay conexión con la API. ¿Está encendida?');
  }

  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) {
    // fetch NO lanza error con un 400 o un 500: hay que mirar res.ok.
    const error = new Error(data.error.message);
    error.code = data.error.code;
    error.details = data.error.details ?? [];
    throw error;
  }
  return { data, total: Number(res.headers.get('X-Total-Count')) };
}

// ---------- 3. Mensajes para la persona ----------
const TEXTOS = {
  INVALID_CREDENTIALS: 'El correo o la contraseña no son correctos.',
  TOO_MANY_REQUESTS: 'Demasiados intentos. Espere 15 minutos.',
  COURSE_FULL: 'Ese curso ya no tiene cupos.',
  ALREADY_ENROLLED: 'Ya está matriculado en ese curso.',
};

function showMessage(text, isError = false) {
  $('#mensaje').textContent = text;
  $('#mensaje').className = isError ? 'error' : 'ok';
  $('#mensaje').hidden = false;
}

function showError(error) {
  if (error.code === 'TOKEN_INVALID') {
    logout();
    return showMessage('Su sesión terminó. Entre de nuevo.', true);
  }
  const detalles = (error.details ?? []).map((d) => d.mensaje).join('. ');
  showMessage(TEXTOS[error.code] ?? (detalles || error.message), true);
}

// ---------- 4. Dibujar ----------
function createItem(text, buttonText, onClick) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text; // textContent y no innerHTML: lo que venga de la base no se ejecuta
  li.append(span);
  if (buttonText) {
    const button = document.createElement('button');
    button.textContent = buttonText;
    button.addEventListener('click', onClick);
    li.append(button);
  }
  return li;
}

function drawSession() {
  $('#form-login').hidden = user !== null;
  $('#sesion').hidden = user === null;
  $('#mis-matriculas').hidden = user?.role !== 'STUDENT';
  $('#usuario').textContent = user ? `${user.name} (${user.role})` : '';
}

async function loadEnrollments() {
  enrolledIds = [];
  if (user?.role !== 'STUDENT') return;
  const { data } = await api('/enrollments/mine');
  const confirmed = data.filter((e) => e.status === 'CONFIRMED');
  enrolledIds = confirmed.map((e) => e.courseId);
  const items = confirmed.map((e) =>
    createItem(e.course.title, 'Cancelar', () => change(`/enrollments/${e.id}/cancel`, 'PATCH', 'Matrícula cancelada.')));
  $('#lista-matriculas').replaceChildren(...(items.length ? items : [createItem('Aún no tiene matrículas.')]));
}

async function loadCourses() {
  const search = new FormData($('#form-buscar')).get('search');
  const { data, total } = await api(`/courses?search=${encodeURIComponent(search)}`);
  $('#conteo').textContent = total === 1 ? '1 curso' : `${total} cursos`;
  const items = data.map((c) => {
    const free = c.capacity - c.enrolled;
    const canEnroll = user?.role === 'STUDENT' && !enrolledIds.includes(c.id);
    return createItem(`${c.title} · ${free} cupos libres`, canEnroll && 'Matricularme', () =>
      change('/enrollments', 'POST', `Quedó matriculado en ${c.title}.`, { courseId: c.id }));
  });
  $('#lista-cursos').replaceChildren(...items);
}

async function refresh() {
  drawSession();
  await loadEnrollments(); // primero las matriculas: los cursos necesitan saber cuales ya tiene
  await loadCourses();
}

// ---------- 5. Acciones ----------
async function change(path, method, okText, body) {
  try {
    await api(path, { method, body });
    showMessage(okText);
    await refresh();
  } catch (error) {
    showError(error);
  }
}

function logout() {
  token = null;
  user = null;
  localStorage.removeItem('token');
  refresh().catch(showError);
}

$('#form-login').addEventListener('submit', async (event) => {
  event.preventDefault(); // que el formulario no recargue la pagina
  const body = Object.fromEntries(new FormData(event.target));
  try {
    const { data } = await api('/auth/login', { method: 'POST', body });
    token = data.token;
    localStorage.setItem('token', token);
    user = (await api('/auth/me')).data;
    event.target.reset();
    showMessage(`Hola, ${user.name}.`);
    await refresh();
  } catch (error) {
    showError(error);
  }
});

$('#form-buscar').addEventListener('submit', (event) => {
  event.preventDefault();
  loadCourses().catch(showError);
});

$('#salir').addEventListener('click', () => {
  $('#mensaje').hidden = true;
  logout();
});

// ---------- 6. Al abrir la pagina ----------
async function start() {
  try {
    if (token) user = (await api('/auth/me')).data; // sigue con la sesion guardada
    await refresh();
  } catch (error) {
    showError(error);
  }
}

start();
```

| Código | Qué hace |
|---|---|
| `api(path, opciones)` | Todas las peticiones pasan por aquí: pone el token y revisa el error |
| `if (!res.ok)` | `fetch` no falla con un 400 o un 500: hay que revisarlo |
| `TEXTOS[error.code]` | Cambia el código de la API por una frase para la persona |
| `textContent` | Escribe texto, nunca HTML. Evita que se ejecute algo malicioso |
| `localStorage` | Guarda el token para seguir dentro al recargar |
| `event.preventDefault()` | Evita que el formulario recargue la página |
| `refresh()` | Vuelve a pedir los datos y redibuja |

**`frontend/styles.css`:**

```css
:root { --azul: #1d4ed8; --borde: #d6dae1; }
* { box-sizing: border-box; }
[hidden] { display: none !important; }
body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a2130; background: #f5f6f8; }
header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 24px; background: #12213f; color: #fff; }
h1, h2 { margin: 0; line-height: 1.2; }
h2 { font-size: 20px; }
main { max-width: 760px; margin: 24px auto; padding: 0 16px; display: grid; gap: 24px; }
form, section { background: #fff; border: 1px solid var(--borde); border-radius: 8px; padding: 20px; display: grid; gap: 12px; }
section form { border: 0; padding: 0; grid-template-columns: 1fr auto; align-items: end; }
label { display: grid; gap: 4px; }
input { font: inherit; padding: 8px 10px; border: 1px solid #8a93a3; border-radius: 6px; }
button { font: inherit; padding: 8px 16px; border: 0; border-radius: 6px; background: var(--azul); color: #fff; cursor: pointer; }
button:hover { background: #163fae; }
button:focus-visible, input:focus-visible { outline: 3px solid #93b4ff; outline-offset: 2px; }
ul { list-style: none; margin: 0; padding: 0; }
li { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid var(--borde); }
p { margin: 0; }
#mensaje { padding: 12px 16px; border-radius: 6px; }
.ok { background: #e2f4e8; color: #14532d; }
.error { background: #fde8e8; color: #8f1616; }
```

| Código | Qué hace |
|---|---|
| `[hidden]` | Lo que tenga `hidden` siempre queda oculto |

**Comprueben:** entren con la clave mala, entren bien, hagan una acción y recarguen. Abran F12: no debe haber errores de CORS.

---

## Parte 4 · Formato de entrega

### El README debe tener

1. Nombre del proyecto y qué problema resuelve.
2. Integrantes, con su usuario de GitHub.
3. URL pública y enlace a `/api-docs`.
4. Tecnologías.
5. Cómo encenderlo desde cero: los comandos exactos, en orden.
6. Tabla de variables de entorno.
7. Usuarios de prueba, uno por cada rol.
8. Cómo ejecutar las pruebas.
9. Tabla de rutas: método, ruta y quién puede usarla.
10. La regla del negocio, en dos o tres líneas.
11. Estructura de carpetas.
12. Qué hizo cada integrante.

### Prueba final: carpeta nueva

Que la haga un integrante en un computador donde el proyecto **no** esté:

```bash
git clone URL-DE-SU-REPOSITORIO prueba-final
cd prueba-final/su-api
npm install
```

Crear el `.env` (en PowerShell):

```powershell
Copy-Item .env.example .env
```

Y seguir:

```bash
docker compose up -d postgres
npx prisma migrate deploy
npx prisma generate
npm run seed
npm test
npm run build
npm start
```

Si algo falla aquí y no en su computador, falta algo en el repositorio. Casi siempre es una variable en `.env.example` o una migración sin subir.

### Cerrar la entrega

Con todo unido en `main`:

```bash
git switch main
git pull
git tag parcial-final
git push origin parcial-final
```

Si después corrigen algo antes de la fecha, muevan la etiqueta:

```bash
git tag -f parcial-final
git push -f origin parcial-final
```

### Qué se envía

| Dato | Ejemplo |
|---|---|
| Integrantes | Nombre completo y usuario de GitHub de cada uno |
| Repositorio | Enlace de GitHub |
| API en internet | `https://su-api.onrender.com/api-docs` |
| Frontend | Enlace, o la carpeta del repositorio |
| Usuarios de prueba | Uno por cada rol |

---

## Parte 5 · La sustentación (9 de diciembre)

Cada equipo tiene 8 minutos. Hablan **todos** los integrantes.

| Parte | Tiempo | Qué se muestra |
|---|---|---|
| Problema | 30 s | Qué resuelve y para quién |
| Demo | 3 a 4 min | El sistema funcionando, desde la página y desde Swagger |
| Decisiones técnicas | 2 a 3 min | La regla del negocio, la seguridad y las pruebas, con el código a la vista |
| Aprendizajes | 1 min | Qué costó y cómo lo resolvieron |
| Cierre | 30 s | URL pública y qué sigue |

**En la demo se pide:**

- [ ] Encender el sistema siguiendo el README.
- [ ] `npm test` en verde.
- [ ] Registrar un usuario con datos que dé el profesor y entrar.
- [ ] Cumplir la regla del negocio y luego romperla: debe salir el error correcto.
- [ ] Repetir un dato único: 409.
- [ ] Entrar sin token (401), con un rol sin permiso (403) y a lo de otra persona (403).
- [ ] Hacer el mismo flujo desde el frontend.

**Entrevista individual.** A cada integrante se le pide mostrar un commit suyo y explicarlo. Deben poder explicar cualquier parte del proyecto, aunque la haya escrito otra persona.

Escriban su plan en `docs/guion-sustentacion.md`: qué dice cada quien y qué harán si el internet falla.

```markdown
# Guion de la sustentación (8 minutos)

| Parte | Tiempo | Qué decimos o mostramos | Quién |
|---|---|---|---|
| 1. Problema | 30 s | Una academia necesita controlar cursos, cupos y matrículas sin sobrevender cupos | Nombre |
| 2. Demo | 3 a 4 min | Entrar como estudiante → buscar un curso → matricularse → error de cupo lleno → cancelar. Entrar como instructor en Swagger → ver matriculados → editar un curso ajeno (403) | Nombre |
| 3. Decisiones técnicas | 2 a 3 min | Capas; transacción con bloqueo para el último cupo; JWT y dueño del recurso; pruebas | Nombre |
| 4. Aprendizajes | 1 min | Una cosa que costó y cómo se resolvió | Todos |
| 5. Cierre | 30 s | URL pública y qué sigue | Nombre |

**Plan B:** si Render o el internet fallan, la demo se hace en local con `docker compose up`.
```

---

## Antes de salir de clase

- [ ] La lista de la Parte 2 está marcada y cada pendiente tiene responsable.
- [ ] Cada integrante hizo al menos un commit hoy.
- [ ] Lo terminado ya está en `main`.
- [ ] El equipo sabe qué día hará la prueba en carpeta nueva.
