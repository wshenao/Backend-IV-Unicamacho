# Academia API

API para manejar cursos, instructores y matrículas de una academia. Controla los cupos: nunca matricula a más estudiantes de los que caben.

- **URL pública:** _(pegar aquí la URL de Render)_
- **Documentación:** `/api-docs`
- **Equipo:** _(nombre y usuario de GitHub de cada integrante)_

![Documentación en Swagger](docs/capturas/swagger.png)

## Tecnologías

Node.js 22, TypeScript, Express 5, Prisma, PostgreSQL 16, JWT, Zod, Swagger, Jest, Supertest, Docker y GitHub Actions.

## Encenderlo desde cero

Necesita Node.js 22 y Docker Desktop.

```bash
git clone https://github.com/wshenao/Backend-IV-Unicamacho.git
cd Backend-IV-Unicamacho/academia-api
npm install
```

Cree el archivo `.env` (en PowerShell):

```powershell
Copy-Item .env.example .env
```

Abra `.env` y cambie `JWT_SECRET` por una clave suya. Luego:

```bash
docker compose up -d postgres   # enciende la base de datos
npx prisma migrate deploy       # crea las tablas
npx prisma generate             # crea el cliente de Prisma
npm run seed                    # carga datos de ejemplo
npm run dev                     # http://localhost:3000/api-docs
```

**Todo dentro de Docker** (base y API): `docker compose up --build -d`.

**Frontend:** abra la carpeta `frontend` con Live Server (puerto 5500).

## Variables de entorno

| Variable | Para qué |
|---|---|
| `DATABASE_URL` | Conexión a PostgreSQL |
| `JWT_SECRET` | Clave para firmar los tokens |
| `PORT` | Puerto de la API (3000 si no se pone) |
| `CORS_ORIGIN` | Páginas que pueden usar la API, separadas por coma |
| `DATABASE_URL_TEST` | Opcional: base de las pruebas. Debe terminar en `_test` |

## Usuarios de prueba

La contraseña de todos es `Clave123*`.

| Correo | Rol |
|---|---|
| `admin@academia.edu` | ADMIN |
| `williams@academia.edu` y `laura@academia.edu` | INSTRUCTOR |
| `ana@estudiante.edu` y `luis@estudiante.edu` | STUDENT |

## Pruebas

```bash
npm test                 # todas
npm test -- --coverage   # con cobertura
```

Usan su propia base (`academia_db_test`): no tocan los datos de desarrollo.

## Rutas

| Método | Ruta | Quién |
|---|---|---|
| POST | `/auth/register`, `/auth/login` | Todos |
| GET | `/auth/me` | Con token |
| GET | `/courses?search=&page=1&limit=20`, `/courses/:id` | Todos |
| GET | `/courses/mine` | INSTRUCTOR |
| POST | `/courses` | INSTRUCTOR, ADMIN |
| PUT, DELETE | `/courses/:id` | Instructor dueño, ADMIN |
| GET | `/courses/:id/enrollments` | Instructor dueño, ADMIN |
| POST | `/enrollments` | STUDENT |
| GET | `/enrollments/mine` | STUDENT |
| PATCH | `/enrollments/:id/cancel` | Estudiante dueño |
| GET | `/instructors`, `/instructors/:id` | Todos |
| POST, PUT, DELETE | `/instructors`, `/instructors/:id` | ADMIN |

Los errores están en [docs/codigos-de-error.md](docs/codigos-de-error.md).

## Estructura

```text
.github/workflows/ci.yml   pruebas automáticas en GitHub
academia-api/
  prisma/                  modelos, migraciones y seed
  src/
    app.ts  index.ts       arma la API · la enciende
    routes/                URL y documentación
    middlewares/           token, rol, validación, límite, errores
    schemas/               reglas de los datos (Zod)
    controllers/           leen la petición y responden
    services/              reglas del negocio
    repositories/          consultas a la base
  tests/                   unitarias y de integración
  Dockerfile  docker-compose.yml
frontend/                  página que usa la API
docs/                      errores, capturas y guion
```

## Desplegar en Render

1. **New → PostgreSQL.** Copie la *Internal Database URL*.
2. **New → Web Service**, elija el repositorio. *Root Directory*: `academia-api`. *Language*: Node.
3. *Build*: `npm ci --include=dev && npx prisma generate && npm run build`
4. *Start*: `npx prisma migrate deploy && npm start`
5. Variables: `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, `CORS_ORIGIN`.
6. Datos de ejemplo, desde su computador y con la *External Database URL*:

```powershell
$env:DATABASE_URL="postgresql://..."; npm run seed
```

7. Ponga la URL pública en este README y en `frontend/config.js`.

## Talleres

- [Taller en clase · Swagger en la API del equipo](talleres/taller-en-clase-swagger.md)
- [Taller práctico · Entrega del parcial final](talleres/taller-entrega-parcial-final.md)
