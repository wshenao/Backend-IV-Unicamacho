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
