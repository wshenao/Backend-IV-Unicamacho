# Taller en clase · Swagger en la API del equipo

**Programación V · Backend · UNIAJC · 25 de noviembre de 2026**
Por equipo de proyecto. **35 minutos en clase.** Vale **5 puntos**.

## Objetivo

Que la API del equipo tenga su documentación en `/api-docs`, con registro, login y al menos un recurso documentados, y que una ruta protegida se pueda ejecutar **desde la propia página** con el botón Authorize.

Al terminar, cualquier persona debe poder hacer esto sin preguntarle nada al equipo:

```text
POST /auth/login  ->  copiar el token  ->  Authorize  ->  ruta protegida  ->  201
```

## Parte 0 · Punto de partida (3 min)

- [ ] La API responde los errores en el formato `{ "error": { "code", "message" } }` (taller de errores y validaciones). Si todavía no, díganselo al profesor: Swagger va a documentar ese formato.
- [ ] Rama nueva desde `main` actualizado:

```bash
git switch main
git pull
git switch -c feature/swagger-docs
```

## Parte 1 · Instalar y montar `/api-docs` (8 min)

```bash
npm install swagger-jsdoc swagger-ui-express
npm install -D @types/swagger-jsdoc @types/swagger-ui-express
```

Creen `src/docs/swagger.ts`:

```typescript
import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'NombreDeSuAPI', version: '1.0.0', description: 'Qué hace la API, en una línea' },
    servers: [{ url: '/', description: 'Este servidor' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {},
    },
  },
  apis: ['./src/routes/*.ts'],
});
```

En `src/index.ts`, **después de las rutas y antes de `notFoundMiddleware`**:

```typescript
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger';

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (req, res) => {
  res.json(swaggerSpec);
});
```

Abran **http://localhost:3000/api-docs**. Debe aparecer la página con el nombre de su API, el botón **Authorize** y el mensaje *No operations defined in spec!* (todavía no hay rutas documentadas).

## Parte 2 · Registro y login (8 min)

Encima de cada ruta en `auth.routes.ts`, un comentario `@swagger`. El de login:

```typescript
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesion y obtener el token JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email, example: "admin@suapi.edu" }
 *               password: { type: string, example: "Clave123*" }
 *     responses:
 *       200:
 *         description: Token para pegar en Authorize
 *       400:
 *         description: Datos de entrada invalidos
 *       401:
 *         description: Credenciales invalidas
 */
router.post('/login', validate(loginSchema), login);
```

Hagan el de registro con el mismo patrón: `name`, `email` y `password` con sus reglas (`minLength`) y respuestas 201, 400 y 409.

Reglas que se revisan:

- El comentario empieza con `/**` y la segunda línea es `@swagger`.
- Es YAML: **espacios, nunca tabuladores**. Si la consola dice *Not all input has been taken into account*, hay un error de indentación en el archivo y la línea que indica.
- Ejemplos reales de su dominio, no `string`.

## Parte 3 · Un recurso completo, con candado (12 min)

Elijan el recurso principal de su proyecto (el equivalente a `courses`).

1. En `swagger.ts`, dentro de `components.schemas`, definan su esquema una vez:

```typescript
Recurso: {
  type: 'object',
  properties: {
    id: { type: 'integer', example: 1 },
    nombre: { type: 'string', example: 'Un ejemplo real' },
  },
},
```

2. Documenten el listado (`GET /recurso`) y la creación (`POST /recurso`). En las respuestas, citen el esquema con `$ref`:

```yaml
 *             schema: { $ref: '#/components/schemas/Recurso' }
```

3. En la ruta protegida agreguen el candado, debajo de `tags`:

```yaml
 *     security:
 *       - bearerAuth: []
```

4. Documenten también `GET /recurso/{id}`, con `{id}` entre llaves (no `:id`) y el parámetro:

```yaml
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: integer, example: 1 }
```

## Parte 4 · Probar el flujo y entregar (4 min)

1. En `/api-docs`: `POST /auth/login` → **Try it out** → **Execute**. Copien el token **sin comillas**.
2. **Authorize** → peguen **solo el token** (Swagger agrega `Bearer`) → **Authorize** → **Close**.
3. Ejecuten su ruta protegida. Debe responder 201 o 200.
4. **Captura** de esa respuesta con el candado cerrado. Guárdenla en `docs/swagger/flujo.png`.
5. Commit, push y **pull request en borrador** con el título **«Hito 2 (borrador)»**:

```bash
git add .
git commit -m "docs: documentacion inicial con swagger"
git push -u origin feature/swagger-docs
```

En GitHub: *Compare & pull request* → flecha de *Create pull request* → **Create draft pull request**.

| Criterio                                                                          | Puntos | Cómo se revisa                          |
| --------------------------------------------------------------------------------- | ------ | --------------------------------------- |
| `/api-docs` abre con el nombre de la API y el botón Authorize                     | 1      | Pull request: `swagger.ts` e `index.ts` |
| Registro y login documentados, con ejemplos reales                                | 1      | Comentarios en `auth.routes.ts`         |
| Un recurso con su esquema en `components` y `$ref` en las rutas                   | 1      | `swagger.ts` y las rutas del recurso    |
| Candado en la ruta protegida y el flujo responde 201 o 200                        | 1,5    | Captura `docs/swagger/flujo.png`        |
| Pull request «Hito 2 (borrador)» abierto hoy, con commits de más de un integrante | 0,5    | GitHub                                  |

## Si algo no funciona

| Síntoma | Solución |
|---|---|
| *No operations defined in spec!* aunque ya escribieron comentarios | El patrón `apis` no coincide con su carpeta de rutas, o el servidor se corrió desde otra carpeta |
| `/api-docs` responde 404 en JSON | Lo montaron después de `notFoundMiddleware`: muévanlo antes |
| No aparece el botón Authorize | Falta `securitySchemes` en `components` |
| 401 `TOKEN_MISSING` aunque se autorizaron | La ruta no tiene `security: - bearerAuth: []` |
| 401 `TOKEN_INVALID` desde Swagger | Pegaron `Bearer eyJ...`: peguen solo el token |
| La ruta se llama con `:id` y responde 400 | En el comentario va `{id}` entre llaves |
| TypeScript no encuentra `swagger-jsdoc` | Falta `npm install -D @types/swagger-jsdoc @types/swagger-ui-express` |

